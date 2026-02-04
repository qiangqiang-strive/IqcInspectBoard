using Dm;
using Dm.util;
using IqcInspectBoard.Models;
using IqcInspectBoard.Services;
using Microsoft.AspNetCore.Mvc;
using SqlSugar;
using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Threading.Tasks;
using static IqcInspectBoard.Services.IQC_InspectBoardService;

namespace IqcInspectBoard.Controllers
{
    public class HomeController : Controller
    {
        //通过构造函数将依赖项传递给类是最常见的依赖注入方式。
        private readonly IQC_InspectBoardService _iqcService;
        public HomeController(IQC_InspectBoardService iqcService)
        {
            _iqcService = iqcService;
        }

        //获取首页Echarts数据
        [HttpPost]
        public async Task<IActionResult> GetAllInfo()
        {
            Dictionary<string, object> dic = new Dictionary<string, object>();

            // 获取 EE检验达成率、ME检验达成率、PCB检验达成率、Packing检验达成率 饼图数据
            var pieData = await GetCheckedYRData();
            // 合并字典,将结果添加到返回字典中
            foreach (var kvp in pieData)
            {
                dic[kvp.Key] = kvp.Value;
            }

            //获取 超48H未检验大类 柱状图数据
            var uncheckedBarData = await GetUncheckedBarData();
            // 合并字典,将结果添加到返回字典中
            foreach (var kvp in uncheckedBarData)
            {
                dic[kvp.Key] = kvp.Value;
            }

            //获取 批退率趋势图 数据
            var LRRData = await GetLRRData();
            // 合并字典,将结果添加到返回字典中
            foreach (var kvp in LRRData)
            {
                dic[kvp.Key] = kvp.Value;
            }

            return new JsonResult(dic);
        }

        //获取 EE检验达成率、ME检验达成率、PCB检验达成率、Packing检验达成率 饼图数据
        private async Task<Dictionary<string, object>> GetCheckedYRData()
        {
            Dictionary<string, object> dic = new Dictionary<string, object>();
            var overdueDaysInfo = await _iqcService.GetCheckedInfo();

            //所有料件逾期天數都爲0，那各類料件單天檢驗達成率均爲100%,故将其初始化为100.0（前端piechart需要这样格式的数据）
            double eeYR = 100.0;  //EE检验达成率
            double meYR = 100.0;  //ME检验达成率
            double pcbYR = 100.0;  //PCB检验达成率
            double packingYR = 100.0;  //Packing检验达成率

            int eeUncheckedNum = 0;  //EE未检验逾期数量
            int meUncheckedNum = 0;  //ME未检验逾期数量
            int pcbUncheckedNum = 0;  //PCB未检验逾期数量
            int packingUncheckedNum = 0;  //Packing未检验逾期数量

            if (overdueDaysInfo != null && overdueDaysInfo.Any())
            {
                //计算逻辑：檢驗達成率看“逾期天數”是否大於2（不含），若超出 則算未達成，统计预期天数超过2天的，
                //EE、ME、PCB、Packing 未检验逾期数量
                foreach (var overdueDays in overdueDaysInfo)
                {
                    if (int.TryParse(overdueDays.overdueDays?.Trim(), out int overdueDayValue) && overdueDayValue > 2)
                    {
                        //大类分类：ME：13*，1G*；PCB：08*；Packing：15*，46*；EE：其他未列入均归类为EE
                        // 使用空条件操作符链式调用，确保 partNo 不为 null 且 Trim 后的值以 "13" 开头
                        if (!string.IsNullOrEmpty(overdueDays.partNo) && 
                            (overdueDays.partNo.Trim().StartsWith("13")|| overdueDays.partNo.Trim().StartsWith("1G")))
                        {
                            meUncheckedNum++;
                        }
                        else if (!string.IsNullOrEmpty(overdueDays.partNo) && overdueDays.partNo.Trim().StartsWith("08"))
                        {
                            pcbUncheckedNum++;
                        }
                        else if (!string.IsNullOrEmpty(overdueDays.partNo) &&
                            (overdueDays.partNo.Trim().StartsWith("15") || overdueDays.partNo.Trim().StartsWith("46")))
                        {
                            packingUncheckedNum++;
                        }
                        else 
                        {
                            eeUncheckedNum++;
                        }
                    }
                }

                //如果四大类有预期的，参考示例：比如待验一共180笔，其中有2笔逾期天数＞2（不含），那达成率=（180-2）/180*100%
                int total = overdueDaysInfo.Count;  //待验总笔数
                if (eeUncheckedNum > 0)
                {
                    eeYR = Math.Round(((double)(total - eeUncheckedNum) / total) * 100, 1);
                }
                if (meUncheckedNum > 0)
                {
                    meYR = Math.Round(((double)(total - meUncheckedNum) / total) * 100, 1);
                }
                if (pcbUncheckedNum > 0)
                {
                    pcbYR = Math.Round(((double)(total - pcbUncheckedNum) / total) * 100, 1);
                }
                if (packingUncheckedNum > 0)
                {
                    packingYR = Math.Round(((double)(total - packingUncheckedNum) / total) * 100, 1);
                }

            }
            dic.Add("eeYR", eeYR);
            dic.Add("meYR", meYR);
            dic.Add("pcbYR", pcbYR);
            dic.Add("packingYR", packingYR);

            return dic;
        }

        // 获取 超48H未检验大类 柱状图数据
        private async Task<Dictionary<string, object>> GetUncheckedBarData()
        {
            Dictionary<string, object> dic = new Dictionary<string, object>();
            var overdueDaysInfo = await _iqcService.GetCheckedInfo();

            // 在没有数据时，生成所有分组，Count 为 0
            var allBigClasses = new List<string>
            {
                "01*", "02*", "03*", "04*", "05*", "06*", "07*", "08*", "09*", "10*","1A*",
                "1B*", "12*", "13*", "14*", "15*", "18*", "0A*", "0B*", "0C*", "46*", "1G*"
            };
            // 当overdueDaysInfo为空时，初始化
            var uncheckedBarData = allBigClasses.Select(bigClass => new 
            {
                bigClass,
                Count = 0,
            }).ToList();

            if (overdueDaysInfo != null && overdueDaysInfo.Any())
            {
                // 定义分组条件
                uncheckedBarData = overdueDaysInfo
                .Where(item => item != null && int.TryParse(item.overdueDays?.Trim(), out int overdueDayValue) && overdueDayValue > 2)
                .GroupBy(item =>
                {
                    if (!string.IsNullOrEmpty(item.partNo) && item.partNo.Trim().StartsWith("01")) return "01*";
                    if (!string.IsNullOrEmpty(item.partNo) && item.partNo.Trim().StartsWith("02")) return "02*";
                    if (!string.IsNullOrEmpty(item.partNo) && item.partNo.Trim().StartsWith("03")) return "03*";
                    if (!string.IsNullOrEmpty(item.partNo) && item.partNo.Trim().StartsWith("04")) return "04*";
                    if (!string.IsNullOrEmpty(item.partNo) && item.partNo.Trim().StartsWith("05")) return "05*";
                    if (!string.IsNullOrEmpty(item.partNo) && item.partNo.Trim().StartsWith("06")) return "06*";
                    if (!string.IsNullOrEmpty(item.partNo) && item.partNo.Trim().StartsWith("07")) return "07*";
                    if (!string.IsNullOrEmpty(item.partNo) && item.partNo.Trim().StartsWith("08")) return "08*";
                    if (!string.IsNullOrEmpty(item.partNo) && item.partNo.Trim().StartsWith("09")) return "09*";
                    if (!string.IsNullOrEmpty(item.partNo) && item.partNo.Trim().StartsWith("10")) return "10*";
                    if (!string.IsNullOrEmpty(item.partNo) && item.partNo.Trim().StartsWith("1A")) return "1A*";
                    if (!string.IsNullOrEmpty(item.partNo) && item.partNo.Trim().StartsWith("1B")) return "1B*";
                    if (!string.IsNullOrEmpty(item.partNo) && item.partNo.Trim().StartsWith("12")) return "12*";
                    if (!string.IsNullOrEmpty(item.partNo) && item.partNo.Trim().StartsWith("13")) return "13*";
                    if (!string.IsNullOrEmpty(item.partNo) && item.partNo.Trim().StartsWith("14")) return "14*";
                    if (!string.IsNullOrEmpty(item.partNo) && item.partNo.Trim().StartsWith("15")) return "15*";
                    if (!string.IsNullOrEmpty(item.partNo) && item.partNo.Trim().StartsWith("18")) return "18*";
                    if (!string.IsNullOrEmpty(item.partNo) && item.partNo.Trim().StartsWith("0A")) return "0A*";
                    if (!string.IsNullOrEmpty(item.partNo) && item.partNo.Trim().StartsWith("0B")) return "0B*";
                    if (!string.IsNullOrEmpty(item.partNo) && item.partNo.Trim().StartsWith("0C")) return "0C*";
                    if (!string.IsNullOrEmpty(item.partNo) && item.partNo.Trim().StartsWith("0G")) return "1G*";
                    return "46*"; // 不属于上述分组的项目
                })
                .Select(g => new
                {
                    bigClass = g.Key,
                    Count = g.Count(),
                })
                .ToList();
            }

            //JS端只需要Y轴的值，X轴在JS端写死了
            List<int> uncheckedBarYaxis = new List<int>();
            foreach (var bigClass in allBigClasses)
            {
                var item = uncheckedBarData.FirstOrDefault(x => x.bigClass == bigClass);
                uncheckedBarYaxis.Add(item != null ? item.Count : 0);
            }

            dic.Add("uncheckedBarData", uncheckedBarYaxis);

            return dic;
        }

        //获取批退率LRR(lot reject rate)折线图数据
        private async Task<Dictionary<string, object>> GetLRRData()
        {
            Dictionary<string, object> dic = new();
            Dictionary<string, object> LRRData = new();
            var rejectYRInfo = await _iqcService.GetRejectYRInfo();

            if (rejectYRInfo != null && rejectYRInfo.Any())
            {
                List<int> xAxisData = new();
                List<string> xAxisDataList = new();
                for (int i = 7; i > 0; i--)
                {
                    int yearWeek = _iqcService.getYearWeek(DateTime.Now.AddDays(-7 * i));
                    xAxisData.Add(yearWeek);
                    xAxisDataList.Add("W" + yearWeek.ToString());
                }
                #region 作为一种思路，保留做参考
                // 这种方案虽然也凑合可以，但是万一哪周没数据，就会出现X轴坐标缺失，上面的方法可靠度更高
                //var xAxisData = rejectYRInfo
                //    .GroupBy(item => item.YearWeek)
                //    .Select(g => g.Key)
                //    .OrderBy(key => key)  // 按照 g.Key 的值升序排列
                //    .ToList();
                //List<string> xAxisDataList = new List<string>();
                //foreach (var xAxis in xAxisData)
                //{
                //    xAxisDataList.add("W" + xAxis);
                //}
                #endregion 作为一种思路，保留做参考

                LRRData.Add("xAxisDataList", xAxisDataList);  //将折线图x轴的坐标list放进去

                //计算逻辑：不合格归属栏位：3001~3004为品质不良，3005以上为非品质不良。
                //品质批退：每周总的品质批退/每周总的批退，非品质批退：每周总的非品质批退/每周总的批退，
                //每周总的批退信息
                var lotReject = rejectYRInfo
                    .Where(item => item != null)
                    .GroupBy(item => item.YearWeek)
                    .Select(g => new { YearWeek = g.Key, Count = g.Count() })
                    .ToList();

                //每周总的品质批退信息
                var qualityReject = rejectYRInfo
                    .Where(item => item != null && int.TryParse(item.DefectiveReason?.Trim(), out int defectiveReason)
                    && defectiveReason >= 3001 && defectiveReason <= 3004)
                    .GroupBy(item => item.YearWeek)
                    .Select(g => new { YearWeek = g.Key, Count = g.Count() })
                    .ToList();

                //每周总的非品质批退信息
                var nonQualityReject = rejectYRInfo
                    .Where(item => item != null && int.TryParse(item.DefectiveReason?.Trim(), out int defectiveReason)
                    && defectiveReason >= 3005)
                    .GroupBy(item => item.YearWeek)
                    .Select(g => new { YearWeek = g.Key, Count = g.Count() })
                    .ToList();

                List<double> qualityRejectYR = new();
                List<double> nonQualityRejectYR = new();
                // 上面分组数据不用排序，顺序由xAxisData的顺序决定。
                foreach (var xAxis in xAxisData)
                {
                    var lotRejectItem = lotReject.FirstOrDefault(x => x.YearWeek == xAxis);
                    var qualityRejectItem = qualityReject.FirstOrDefault(x => x.YearWeek == xAxis);
                    var nonQualityRejectItem = nonQualityReject.FirstOrDefault(x => x.YearWeek == xAxis);

                    if (lotRejectItem != null && qualityRejectItem != null)
                    {
                        //由于前端用的0.12%格式的数据，所以此处要计算结果要*100
                        qualityRejectYR.Add(Math.Round(((double)qualityRejectItem.Count / lotRejectItem.Count) * 100, 2));
                    }
                    else
                    {
                        qualityRejectYR.Add(0.00);
                    }

                    if (lotRejectItem != null  && nonQualityRejectItem != null)
                    {
                        nonQualityRejectYR.Add(Math.Round(((double)nonQualityRejectItem.Count / lotRejectItem.Count) * 100, 2));
                    }
                    else
                    {
                        nonQualityRejectYR.Add(0.00);
                    }

                }
                LRRData.Add("qualityRejectYR", qualityRejectYR);  //将品质异常的批退率list放进去
                LRRData.Add("nonQualityRejectYR", nonQualityRejectYR);  //将非品质异常的批退率list放进去
            }

            dic.Add("LRRData", LRRData);

            return dic;
        }

        #region 点击 Echarts 获取弹窗数据
        //点击 超48H未检验大类柱状图 获取弹窗数据
        [HttpPost]
        public async Task<IActionResult> GetBarModalInfo()
        {
            Dictionary<string, object> dic = new Dictionary<string, object>();
            //获取 超48H未检验大类 柱状图数据
            var checkedInfo = await _iqcService.GetModalCheckedInfo();
            if (checkedInfo != null && checkedInfo.Any())
            {
                // 筛选出逾期时间超过两天的数据
                //.Select((s, index) => new { ... }) 的 index 参数就是当前元素的索引，从 0 开始，直接加 1 就得到序号。
                var uncheckedList = checkedInfo
                    .Where(item => item != null && int.TryParse(item.overdueDays?.Trim(), out int overdueDayValue) && overdueDayValue > 2)
                    .Select((s, index) => new
                    {
                        SerialNumber = index + 1,  // 序号从1开始
                        s.partNo,
                        s.qty,
                        s.receivedDate,
                        s.receivedTime
                    })
                    .ToList();

                dic.Add("uncheckedList", uncheckedList);
            }
            else 
            {
                dic.Add("uncheckedList", "noData");
            }

            return new JsonResult(dic);
        }

        //点击 批退率LRR(lot reject rate)折线图 获取弹窗数据
        [HttpPost]
        public async Task<IActionResult> GetLineModalInfo()
        {
            Dictionary<string, object> dic = new Dictionary<string, object>();
            //获取 超48H未检验大类 柱状图数据
            List<ModalLLRInfo> modalLLRList = await _iqcService.GetModalLLRInfo();


            if (modalLLRList != null && modalLLRList.Any())
            {
                //给前端加一个序号列
                //.Select((s, index) => new { ... }) 的 index 参数就是当前元素的索引，从 0 开始，直接加 1 就得到序号。
                var LLRList = modalLLRList
                    .Select((s, index) => new
                    {
                        SerialNumber = index + 1,  // 序号从1开始
                        s.UpdateWeek,
                        s.InspectionDate,
                        s.VChineseName,
                        s.PartNo,
                        s.GrQty,
                        s.InspectionQty,
                        s.DefectiveQty,
                        s.DefectiveReason,
                        s.DefectiveRemark,
                    }).ToList();
                dic.Add("LLRList", LLRList);
            }
            else
            {
                dic.Add("LLRList", "noData");
            }

            return new JsonResult(dic);
        }
        #endregion 点击 Echarts 获取弹窗数据


        //这个不管用不用，必须要保留，.NET Core 框架前后端响应需要
        public IActionResult Index()
        {
            return View();
        }

        #region 创建项目时自动生成的
        //private readonly ILogger<HomeController> _logger;

        //public HomeController(ILogger<HomeController> logger)
        //{
        //    _logger = logger;
        //}

        //public IActionResult Index()
        //{
        //    return View();
        //}

        //public IActionResult Privacy()
        //{
        //    return View();
        //}

        //[ResponseCache(Duration = 0, Location = ResponseCacheLocation.None, NoStore = true)]
        //public IActionResult Error()
        //{
        //    return View(new ErrorViewModel { RequestId = Activity.Current?.Id ?? HttpContext.TraceIdentifier });
        //}
        #endregion 创建项目时自动生成的
    }
}
