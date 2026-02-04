namespace IqcInspectBoard.Models
{
    public class IQC_RejectYR
    {
        public int id { get; set; }

        public string? Plant { get; set; }
        public string? InspectionSheetNo { get; set; }
        public string? QType { get; set; }
        public string? QTypeDesc { get; set; }
        public string? PartNo { get; set; }

        public string? PartDesc { get; set; }
        public string? PartSpec { get; set; }
        public string? Marking { get; set; }
        public string? PoNo { get; set; }
        public string? Vendor { get; set; }

        public string? VChineseName { get; set; }
        public string? VEnglishName { get; set; }
        public string? GrDate { get; set; }
        public string? GrTime { get; set; }
        public string? GrQty { get; set; }

        public string? InspectionDate { get; set; }
        public string? InspectionStatus { get; set; }
        public string? StateDesc { get; set; }
        public string? InspectionQty { get; set; }
        public string? AccQty { get; set; }

        public string? DefectiveQty { get; set; }
        public string? DamageQty { get; set; }
        public string? TestResult { get; set; }
        public string? InspectionMode { get; set; }
        public string? Desc { get; set; }

        public string? DefectiveReason { get; set; }
        public string? DefectiveRemark { get; set; }
        // 下面这些都是down 下来数据后，填充的字段，非Esap字段
        public DateTime? UpdateDate { get; set; }
        public int? UpdateYear { get; set; }
        public int? UpdateMonth { get; set; }
        public int? UpdateWeek { get; set; }
        public int? YearMonth { get; set; }
        public int? YearWeek { get; set; }
        //插入时间和down esap 数据的时间不一样，是今天down昨天的数据
        public DateTime? InsertDate { get; set; }
        public DateTime? InsertDatetime { get; set; }
    }
}
