using IqcInspectBoard.Services;
using SqlSugar;

var builder = WebApplication.CreateBuilder(args);

//在全局设置中配置JSON的序列化设置，使其遵守C#的命名规范。防止对象属性名称到前端全变小写
builder.Services.AddControllers()
    .AddJsonOptions(options =>
    {
        options.JsonSerializerOptions.PropertyNamingPolicy = null;
    });

// Add services to the container.
builder.Services.AddControllersWithViews();

// 配置 SqlSugar
var connectionString = builder.Configuration.GetConnectionString("DefaultConnection");  // 从配置文件读取连接字符串
builder.Services.AddScoped<ISqlSugarClient>(db =>
    new SqlSugarClient(new ConnectionConfig
    {
        ConnectionString = connectionString, // 数据库连接字符串
        DbType = DbType.SqlServer, // 数据库类型，SQL Server
        IsAutoCloseConnection = true, // 自动关闭连接
        InitKeyType = InitKeyType.Attribute // 从实体类的特性来初始化主键
    })
);

// 一定要注册 IQC_InspectBoardService(HomeController 依赖注入需要 IQC_InspectBoardService)
//IQC_InspectBoardService 需要 ISqlSugarClient,前面已注册过 ISqlSugarClient，所以这里不需要再注册了
builder.Services.AddScoped<IQC_InspectBoardService>();

var app = builder.Build();

// Configure the HTTP request pipeline.
if (!app.Environment.IsDevelopment())
{
    app.UseExceptionHandler("/Home/Error");
    // The default HSTS value is 30 days. You may want to change this for production scenarios, see https://aka.ms/aspnetcore-hsts.
    app.UseHsts();
}

app.UseHttpsRedirection();
app.UseStaticFiles();

app.UseRouting();

app.UseAuthorization();

app.MapControllerRoute(
    name: "default",
    pattern: "{controller=Home}/{action=Index}/{id?}");

app.Run();
