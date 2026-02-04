using Dm;
using IqcInspectBoard.Models;
using SqlSugar;
using System.Collections.Generic;
using System.Globalization;
using System.Threading.Tasks;  //使用异步方法一定要加上这行代码

namespace IqcInspectBoard.Services
{
    public class IQC_InspectBoardService
    {
        //通过构造函数将依赖项传递给类是最常见的依赖注入方式。
        private readonly ISqlSugarClient _db;

        public IQC_InspectBoardService(ISqlSugarClient db)
        {
            _db = db;
        }

        // 查询当前日期，从Esap上down下来的数据,料号和逾期天数的详细信息
        public async Task<List<UncheckedInfo>> GetCheckedInfo()
        {
            var currentDate = DateTime.Now.AddHours(-8).Date;  //8点之前算昨天，八点之后算今天
            var checkedInfo = await _db.Queryable<IQC_InspectBoard>()
                                            .Where(s => s.updateDate == currentDate)
                                            .Select(s => new UncheckedInfo { partNo=s.partNo, overdueDays = s.overdueDays})
                                            .ToListAsync();
            return checkedInfo;
        }
        // 从上周开始，统计7周数据
        public async Task<List<RejectYRInfo>> GetRejectYRInfo()
        {
            var lastweek_date = DateTime.Now.AddDays(-7);//上周的日期
            var last7week_date = DateTime.Now.AddDays(-7*7);//7周前的日期
            int lastweek_yearWeek = getYearWeek(lastweek_date); //通过时间获取上周的年周
            int last7week_yearWeek = getYearWeek(last7week_date); //通过时间获取7周前的年周

            var rejectInfo = await _db.Queryable<IQC_RejectYR>()
                                            .Where(s => s.YearWeek >= last7week_yearWeek && s.YearWeek <= lastweek_yearWeek)
                                            .Select(s => new RejectYRInfo { YearWeek = s.YearWeek, DefectiveReason = s.DefectiveReason })
                                            .ToListAsync();
            return rejectInfo;
        }

        // 查询当前日期，从Esap上down下来的数据（从当前日期往前推30天的数据）,料号、逾期天数、QTY、receivedDate、receivedTime的详细信息
        public async Task<List<ModalCheckedInfo>> GetModalCheckedInfo()
        {
            var currentDate = DateTime.Now.AddHours(-8).Date;  //8点之前算昨天，八点之后算今天
            var checkedInfo = await _db.Queryable<IQC_InspectBoard>()
                                            .Where(s => s.updateDate == currentDate)
                                            .Select(s => new ModalCheckedInfo
                                            {
                                                partNo = s.partNo,
                                                overdueDays = s.overdueDays,
                                                qty = s.qty,
                                                receivedDate = s.receivedDate,
                                                receivedTime = s.receivedTime
                                            })
                                            .ToListAsync();
            return checkedInfo;
        }
        
        //查询上周批退率数据（LLR批退率缩写）
        public async Task<List<ModalLLRInfo>> GetModalLLRInfo()
        {
            var lastweek_date = DateTime.Now.AddDays(-7);//上周的日期
            int lastweek_yearWeek = getYearWeek(lastweek_date); //通过时间获取上周的年周

            var LLRInfo = await _db.Queryable<IQC_RejectYR>()
                                    .Where(s => s.YearWeek == lastweek_yearWeek && !string.IsNullOrEmpty(s.DefectiveReason))
                                    .Select(s => new ModalLLRInfo
                                    {
                                        UpdateWeek = s.UpdateWeek,
                                        InspectionDate = s.InspectionDate,
                                        VChineseName = s.VChineseName,
                                        PartNo = s.PartNo,
                                        GrQty = s.GrQty,
                                        InspectionQty = s.InspectionQty,
                                        DefectiveQty = s.DefectiveQty,
                                        DefectiveReason = s.DefectiveReason,
                                        DefectiveRemark = s.DefectiveRemark,
                                    })
                                    .ToListAsync();
            return LLRInfo;
        }
        //通过时间获取年周
        public int getYearWeek(DateTime datetime) {
            // 将年份转换为字符串，获取最后两位
            string lastTwoDigits = datetime.Year.ToString().Substring(2, 2);

            // 获取符合 ISO 8601 标准的文化信息
            CultureInfo culture = CultureInfo.InvariantCulture;
            Calendar calendar = culture.Calendar;

            // 使用 ISO 8601 标准来计算当前日期是第几周
            int weekOfYear = calendar.GetWeekOfYear(datetime, CalendarWeekRule.FirstFourDayWeek, DayOfWeek.Monday);
            int yearWeek = int.Parse(lastTwoDigits + weekOfYear.ToString());
            return yearWeek;

            //简易版，上面的更符合iso国际标准
            //string year = time.Year.ToString();
            //GregorianCalendar gc = new GregorianCalendar();
            //int week = gc.GetWeekOfYear(time, CalendarWeekRule.FirstDay, DayOfWeek.Monday);
            //string result = year + week.ToString();
        }

        //如果DTO 类（数据传输对象）仅用于这个方法的返回数据，将 DTO类与使用方法放在同一个类中，而不需要额外创建一个类，
        //这样做是完全可以的。如果该 DTO 类在多个方法之间共享或者可能扩展，就单独创建一个类会更清晰。

        //DTO 类（数据传输对象）来传递Echarts查询结果（料号和逾期天数）
        public class UncheckedInfo
        {
            public string? partNo { get; set; }
            public string? overdueDays { get; set; }
        }
        //DTO 类（数据传输对象）来传递Echarts查询结果（down Esap data 日期的年周，批退原因代码）
        public class RejectYRInfo
        {
            public int? YearWeek { get; set; }
            public string? DefectiveReason { get; set; }
        }

        //DTO 类（数据传输对象）来传递弹窗查询结果（料号、逾期天数、QTY、receivedDate、receivedTime）
        public class ModalCheckedInfo
        {
            public string? partNo { get; set; }
            public string? overdueDays { get; set; }
            public string? qty { get; set; }
            public string? receivedDate { get; set; }
            public string? receivedTime { get; set; }
        }

        //DTO 类（数据传输对象）来传递弹窗查询结果（料号、逾期天数、QTY、receivedDate、receivedTime）
        public class ModalLLRInfo
        {
            public int? UpdateWeek { get; set; }  //周別
            public string? InspectionDate { get; set; }  //日期
            public string? VChineseName { get; set; }  //厂商
            public string? PartNo { get; set; }  //料号
            public string? GrQty { get; set; }  //入料数量
            public string? InspectionQty { get; set; }  //抽样数
            public string? DefectiveQty { get; set; }  //不良数
            public string? DefectiveReason { get; set; }  //不良代码

            public string? DefectiveRemark { get; set; }  //不良代码
        }

    }
}
