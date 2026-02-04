using Dm;
using SqlSugar;

namespace IqcInspectBoard.Models
{
    public class IQC_InspectBoard
    {
        //使用[SugarColumn] 主要是为了提供更多控制（如字段名、是否可空、是否主键等），尤其是在字段名称不一致或者你需要更细粒度的配置时。
        //[SugarColumn(ColumnName = "updateDate", IsNullable = true)] // 对应数据库中的updateDate字段
        //public DateTime? UpdateDate { get; set; } // 使用可空类型以处理NULL值
        //控制字段特性：
        //IsPrimaryKey：指定该字段是否是主键。
        //IsIdentity：指定该字段是否是自动递增。
        //IsNullable：明确指定该字段是否可以为 NULL。
        //如果没有特别需求，并且属性名&类型和数据库字段一致，SqlSugar 会自动完成映射，可以省略 [SugarColumn] 特性。

        //public string CompanyId { get; set; } = string.Empty;
        //语法声明了一个字符串类型的属性 CompanyId，并在声明时赋予它一个空字符串的默认值。
        //即便在对象创建时没有显式给该属性赋值，它也会被初始化为空字符串。
        //这样的做法有助于避免 null 值带来的潜在问题，特别是在处理字符串时，可以避免对 null 值进行不必要的空值检查。

        [SugarColumn(IsPrimaryKey = true, IsIdentity = true)] // 主键且自动递增
        public int id { get; set; }

        public string? year { get; set; }
        public string? refNo { get; set; }
        public string? item { get; set; }
        public string? inspectNo { get; set; }
        public string? type { get; set; }

        public string? approval { get; set; }
        public string? partNo { get; set; }
        public string? desc { get; set; }
        public string? spec { get; set; }
        public string? batch { get; set; }

        public string? vendor { get; set; }
        public string? name { get; set; }
        public string? qcResult { get; set; }
        public string? qty { get; set; }
        public string? site { get; set; }

        public string? mrpArea { get; set; }
        public string? sl { get; set; }
        public string? hsf { get; set; }
        public string? receivedDate { get; set; }
        public string? receivedTime { get; set; }

        public string? bin { get; set; }
        public string? binQty { get; set; }
        public string? hubId { get; set; }
        public string? inspector { get; set; }
        public string? inspectStatus { get; set; }

        public string? inspectDesc { get; set; }
        public string? bsFlag { get; set; }
        public string? gaFlag { get; set; }
        public string? sampleNo { get; set; }
        public string? containerNo { get; set; }

        public string? floorNo { get; set; }
        public string? shelfNo { get; set; }
        public string? location { get; set; }
        public string? fixtureNo { get; set; }
        public string? monthReminder { get; set; }

        public string? remark { get; set; }
        public string? materialStatus { get; set; }
        public string? testLevel { get; set; }
        public string? waiveStatus { get; set; }
        public string? poPayTerms { get; set; }

        public string? qualityInspectLevel { get; set; }
        public string? overdueDays { get; set; }
        public string? sipLabel { get; set; }
        public string? abnormalResume { get; set; }
        public string? incomingTimes { get; set; }

        public string? packingWays { get; set; }
        public string? tapeMaterial { get; set; }
        public string? tapeWidth { get; set; }
        public string? tapePitch { get; set; }
        public string? columnQty { get; set; }

        public string? rowQty { get; set; }
        public string? inboundDn { get; set; }
        public string? applicant { get; set; }
        public string? purchaseGroup { get; set; }
        public string? brokerOrNot { get; set; }

        public DateTime? updateDate { get; set; }
        public DateTime? updateDatetime { get; set; }
    }
}
