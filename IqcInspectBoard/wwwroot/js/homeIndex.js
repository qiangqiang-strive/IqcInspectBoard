// DOM加载完成后初始化图表
document.addEventListener('DOMContentLoaded', () => {
    // 延迟初始化
    setTimeout(initializeCharts, 50);
    setInterval(function () {
        // 每10分钟的第0秒刷新数据
        if (moment().minute() % 10 === 0 && moment().seconds() === 0) {
            window.location.reload();
        }
    }, 1000); // 每秒检查一次
});

function initializeCharts() {
    // 定义一个变量来收集所有错误信息
    var allErrors = '';

    //jquery自带的封装的请求方法
    $.post('/Home/GetAllInfo',
        JSON.stringify({}),
        { contentType: 'application/json' })
        .done(function (data) {
            //每一个图表单独try catch捕获异常，避免一个出错，所有的图表都加载不了
            // 尝试初始化饼图
            try {
                initPieChart('eePieChart', data.eeYR, 'EE检验达成率');
            } catch (error) {
                allErrors += "EE检验达成率图初始化失败: " + error.message + "\n";
            }

            try {
                initPieChart('mePieChart', data.meYR, 'ME检验达成率');
            } catch (error) {
                allErrors += "ME检验达成率图初始化失败: " + error.message + "\n";
            }

            try {
                initPieChart('pcbPieChart', data.pcbYR, 'PCB检验达成率');
            } catch (error) {
                allErrors += "PCB检验达成率图初始化失败: " + error.message + "\n";
            }

            try {
                initPieChart('packingPieChart', data.packingYR, 'PACKING检验达成率');
            } catch (error) {
                allErrors += "PACKING检验达成率图初始化失败: " + error.message + "\n";
            }

            // 初始化 超48H未检验大类 柱状图
            try {
                initUncheckedBarChart('uncheckedBarChart', data.uncheckedBarData, "超48H未检验大类");
            } catch (error) {
                allErrors += "超48H未检验大类图初始化失败: " + error.message + "\n";
            }

            // 初始化 批退率 trend chart 折线图
            try {
                initRejectTrendChart('rejectTrendChart', data.LRRData, "批退率 trend chart");
            } catch (error) {
                allErrors += "批退率 trend chart图初始化失败: " + error.message + "\n";
            }

            // 如果有错误信息，弹出详细错误提示
            if (allErrors) {
                alert("初始化过程中发生了以下错误:\n" + allErrors);
            }
        })
        .fail(function (error) {
            var errorMessage = "AJAX请求获取后台数据失败: " + error.status + " - " + error.statusText + "\n";

            // 弹出带有详细错误信息的警告框
            alert(errorMessage);
        });
}

// 初始化 EE检验达成率、ME检验达成率、PCB检验达成率、Packing检验达成率 饼图
function initPieChart(canvasId, data, titleName) {
    var chartDom = document.getElementById(canvasId);
    var myChart = echarts.init(chartDom);

    var dataValue = data || -100;

    var option = {
        title: {
            text: titleName,  // 替换为你的标题
            left: 'center',
            top: '5vh',
            textStyle: {
                fontSize: '2.4rem',   // 设置字体大小
                color: 'white',    // 设置字体颜色为白色
                fontWeight: 'bolder'  // 设置字体加粗
            }
        },
        tooltip: {
            trigger: 'item',
            //formatter: function (params) {
            //    return `${params.name}: ${params.value}%`;  // 格式化显示数据
            //},
            textStyle: {
                fontSize: '1.2rem',  // 设置字体大小
                //color: 'white',    // 设置字体颜色
                //fontWeight: 'bold',  // 设置字体加粗
                //fontFamily: 'Arial'  // 设置字体类型
            }
        },
        series: [
            {
                name: 'Access From',
                type: 'pie',
                radius: ['40%', '80%'],
                center: ['50%', '55%'],
                avoidLabelOverlap: false,
                label: {
                    show: false,  // 显示数据标签
                    //position: 'outside',  // 数据标签显示在圆环外部
                    //color: 'black',  // 数据标签颜色为白色
                    //fontWeight: 'bolder',  // 数据标签字体加粗
                },
                //emphasis: {
                //    label: {
                //        show: true,
                //        fontSize: '2rem',  // 高亮时数据标签字体大小
                //        fontWeight: 'bold',
                //        color: 'white'  // 高亮时字体颜色为白色
                //    }
                //},
                //labelLine: {
                //    show: true,  // 显示连接线
                //    lineStyle: {
                //        color: 'white'  // 连接线颜色为白色
                //    }
                //},
                data: [
                    {
                        value: dataValue,
                        name: '达成率',
                        itemStyle: {
                            color: '#4CAF50'  // 绿色 (LimeGreen)
                        }
                    },
                    {
                        value: (100.0 - dataValue).toFixed(1),
                        name: '未达成率',
                        itemStyle: {
                            color: '#FF9800'  // 橙色 (DarkGray)
                        }
                    }
                ]
            }
        ]
    };

    option && myChart.setOption(option);

    myChart.setOption({
        graphic: [
            {
                type: 'text',
                left: 'center',
                top: '50%',
                style: {
                    text: dataValue == 100 ? dataValue + '%' : (dataValue == -100 ? 'NA' : dataValue + '%'), // 根据条件判断显示 'NA'、'0%' 或 shu2 百分比

                    fill: 'white', // 字体颜色
                    font: 'bold sans-serif',
                    fontSize: '2.4rem'
                }
            },

        ]
    });
    
}


//填充 超48H未检验大类 柱状图
function initUncheckedBarChart(canvasId, data, titleName) {
    var chartDom = document.getElementById(canvasId);
    var myChart = echarts.init(chartDom);
    var dataValue = data;
    
    // 计算数据中的最大值
    var maxDataValue = Math.max(...dataValue);  // 获取数据中的最大值
    var interval = 1;
    var yAxisMaxValue = Math.round(maxDataValue * 4 / 3);  // 对 y 轴最大值做适当增幅
    if (yAxisMaxValue < 5) {
        yAxisMaxValue = 5;  // 强制设置 y 轴的最大值为 5
    }
    else {
        if (yAxisMaxValue % 5 >= 3) {
            interval = Math.ceil(yAxisMaxValue / 5);
            yAxisMaxValue = 5 * interval;
        } else {
            interval = Math.floor(yAxisMaxValue / 5);
        }
        
    }

    var option = {
        title: {
            text: titleName,  // 替换为你的标题
            left: 'center',
            textStyle: {
                fontSize: '2.4rem',   // 设置字体大小
                color: 'white',    // 设置字体颜色为白色
                fontWeight: 'bolder'  // 设置字体加粗
            }
        },
        legend: {
            orient: 'horizontal',
            right: '2%',
            textStyle: {
                color: 'white',
                fontSize: '1.6rem'
            },
            data: ['48H未检验'],
            
        },
        grid: {
            left: '6%',   // 设置图表左侧边距
            right: '5%',  // 设置图表右侧边距
            bottom: '15%', // 设置图表底部边距
            top: '25%'     // 设置图表顶部边距
        },
        xAxis: {
            type: 'category',
            data: ['01*', '02*', '03*', '04*', '05*', '06*', '07*', '08*', '09*', '10*', '1A*',
                '1B*', '12*', '13*', '14*', '15*', '18*', '0A*', '0B*', '0C*', '46*', '1G*'],
            axisLabel: {
                color: 'white',  // 设置 x 轴标签字体颜色为白色
                fontWeight: 'bolder',  // 加粗 x 轴标签
                fontSize: '1.4rem',  // 设置字体大小以适应更多坐标标签
                rotate: 90,  // 设置坐标标签倾斜角度，避免重叠
            },
            axisLine: {
                lineStyle: {
                    color: 'white',  // 设置 x 轴线颜色为白色
                    width: 2  // 设置 x 轴线宽度
                }
            },
            splitLine: {
                show: false  // 去掉 x 轴的分割线
            }
        },
        yAxis: {
            type: 'value',
            max: yAxisMaxValue,  // 设置 y 轴的最大值
            interval: interval,  // 设置 y 轴的刻度间隔为 1
            axisLabel: {
                color: 'white',  // 设置 y 轴标签字体颜色为白色
                fontWeight: 'bolder',  // 加粗 y 轴标签
                fontSize: '1.6rem'
            },
            axisLine: {
                lineStyle: {
                    color: 'white',  // 设置 y 轴线颜色为白色
                    width: 2  // 设置 y 轴线宽度
                }
            },
            splitLine: {
                show: false  // 去掉 y 轴的分割线
            },
        },
        series: [
            {
                name: '48H未检验',  // 设置 series 的 name 属性，确保和 legend 配置一致
                data: dataValue,
                type: 'bar',
                itemStyle: {
                    color: '#5b9bd5'  // 设置柱子的颜色
                },
                label: {
                    show: true,  // 显示数据标签
                    position: 'inside',  // 设置标签显示在顶部
                    color: 'white',  // 设置标签字体颜色为白色
                    fontWeight: 'bolder' ,  // 设置标签字体加粗
                    fontSize: '1.4rem'
                }
            }
        ]
    };

    option && myChart.setOption(option);

}

//填充 批退率 trend chart 折线图
//data需要包括xAxis数据list 、品质批退数据list、非品质批退数据list
function initRejectTrendChart(canvasId, data, titleName) {
    var chartDom = document.getElementById(canvasId);
    var myChart = echarts.init(chartDom);
    
    nonQualityReject = data.nonQualityRejectYR;
    qualityReject = data.qualityRejectYR;
    xAxisData = data.xAxisDataList;

    // 计算 qualityReject 和 nonQualityReject 的最大值
    const yAxisMax = Math.max(Math.max(...qualityReject), Math.max(...nonQualityReject));
    var interval = 1;
    var yAxisMaxValue = Math.round(yAxisMax * 4 / 3);  // 对 y 轴最大值做适当增幅(使图表看起来更协调)
    if (yAxisMaxValue < 3) {
        yAxisMaxValue = 3;  // 强制设置 y 轴的最大值为 5
    }
    else {
        if (yAxisMaxValue % 5 >= 3) {
            interval = Math.ceil(yAxisMaxValue / 3);
            yAxisMaxValue = 3 * interval;
        } else {
            interval = Math.floor(yAxisMaxValue / 3);
        }

    }
    const option = {
        //backgroundColor: 'rgba(0, 0, 0, 1)', //设置无背景色
        title: {
            text: titleName,
            left: 'center',
            textStyle: {
                fontSize: '2.4rem',   // 设置字体大小
                color: 'white',    // 设置字体颜色为白色
                fontWeight: 'bolder'  // 设置字体加粗
            }
        },
        tooltip: {
                trigger: 'axis'
            },
        legend: {
            data: ['品质批退', '非品质批退'],
            orient: 'horizontal',
            right: '8%',
            top: '12%',
            textStyle: {
                color: 'white',
                fontSize: '1.2rem'
            }
        },
        color: ['dodgerblue', '#FF9800'], //颜色和上面图例、下面series的颜色顺序要一致。
        grid: {
            top: '25%',
            right: '4%',
            left: '10%',
            bottom: '15%'
        },
        xAxis: {
            type: 'category',
            data: xAxisData,
            axisLabel: {
                textStyle: {
                    color: 'white',
                    fontSize: '1.4rem'
                },
            },
            axisLine: {
                lineStyle: {
                    color: 'white',  // 设置 x 轴线颜色为白色
                    width: 2  // 设置 x 轴线宽度
                }
            }
        },

        yAxis: {
            type: 'value',
            max: yAxisMaxValue,  // 设置 y 轴的最大值
            min: 0, // 设置y轴的最小值为0
            interval: interval,  // 设置 y 轴的刻度间隔为 1
            //splitNumber: 3,  // 保证y轴显示3个刻度
            splitLine: {
                show: false,
            },
            axisLabel: {
                textStyle: {
                    color: 'white',
                    fontSize: '1.4rem'
                },
                formatter: function (value) {
                    return value.toFixed(2) + '%'; // 保留两位小数并加上百分号
                }
            }
        },
        series: [
            {
                name: '品质批退',
                type: 'line',
                data: qualityReject,
                itemStyle: {
                    normal: { lineStyle: { color: 'dodgerblue' } }
                },
                label: {
                    normal: {
                        show: true,//折线点的数据
                        position: 'top',//标签的位置。
                        color: 'dodgerblue',
                        fontSize: '1.2rem',
                        formatter: function (params) {
                            return params.value.toFixed(2) + '%'; // 保留两位小数并加上百分号
                        }
                    }
                },
            },
            {
                name: '非品质批退',
                type: 'line',
                data: nonQualityReject,
                itemStyle: {
                    normal: { lineStyle: { color: '#FF9800' } }
                },
                label: {
                    normal: {
                        show: true,//折线点的数据
                        position: 'top',//标签的位置。
                        color: '#FF9800',
                        fontSize: '1.2rem',
                        formatter: function (params) {
                            return params.value.toFixed(2) + '%'; // 保留两位小数并加上百分号
                        }
                    }
                },
            }
        ]
    };

    option && myChart.setOption(option);
}

//***************************************点击图表跳出弹窗**************************************************************/
//点击 超48H未检验大类 柱状图 跳出弹窗
function GetBarModaldata() {
    //jquery自带的封装的请求方法
    $.post('/Home/GetBarModalInfo',
        JSON.stringify({}),
        { contentType: 'application/json' })
        .done(function (data) {
            $('#myTable1').bootstrapTable('destroy');
            $('#myTable1').bootstrapTable({
                data: data.uncheckedList, // 直接使用数据，无需额外变量
                undefinedText: '',
                columns: [
                    {
                        field: 'SerialNumber', title: '序号', width: 50,
                        cellStyle: function (value, row, index) {
                            return { css: { "color": "white" } }; // 设置字体颜色为红色
                        }
                    },
                    {
                        field: 'partNo', title: 'Part No.', width: 150,
                        cellStyle: function (value, row, index) {
                            return { css: { "color": "white" } }; // 设置字体颜色为红色
                        }
                    },
                    {
                        field: 'qty', title: 'QTY', width: 150,
                        cellStyle: function (value, row, index) {
                            return { css: { "color": "white" } }; // 设置字体颜色为红色
                        }
                    },
                    {
                        field: 'receivedDate', title: 'Received Date', width: 100,
                        cellStyle: function (value, row, index) {
                            return { css: { "color": "white" } }; // 设置字体颜色为红色
                        }
                    },
                    {
                        field: 'receivedTime', title: 'Received Time', width: 100,
                        cellStyle: function (value, row, index) {
                            return { css: { "color": "white" } }; // 设置字体颜色为红色
                        }
                    }
                ]
            });
            $("#exampleModal").modal('show');
        })
        .fail(function (data) {
            alert('error' + data);
        });
}

//点击 批退率 折线图 跳出弹窗
function GetLineModaldata() {
    //jquery自带的封装的请求方法
    $.post('/Home/GetLineModalInfo')
        .done(function (data) {
            $('#myTable1').bootstrapTable('destroy');
            $('#myTable1').bootstrapTable({
                data: data.LLRList, // 直接使用数据，无需额外变量
                undefinedText: '',
                columns: [
                    {
                        field: 'SerialNumber', title: '序号',
                        cellStyle: function (value, row, index) {
                            return { css: { "color": "white" } }; // 设置字体颜色为红色
                        }
                    },
                    {
                        field: 'UpdateWeek', title: '周別',
                        cellStyle: function (value, row, index) {
                            return { css: { "color": "white" } }; // 设置字体颜色为红色
                        }
                    },
                    {
                        field: 'InspectionDate', title: '日期', 
                        cellStyle: function (value, row, index) {
                            return { css: { "color": "white" } }; // 设置字体颜色为红色
                        }
                    },
                    {
                        field: 'VChineseName', title: '厂商', 
                        cellStyle: function (value, row, index) {
                            return { css: { "color": "white" } }; // 设置字体颜色为红色
                        }
                    },
                    {
                        field: 'PartNo', title: '料号', 
                        cellStyle: function (value, row, index) {
                            return { css: { "color": "white" } }; // 设置字体颜色为红色
                        }
                    },
                    {
                        field: 'GrQty', title: '入料数量',
                        cellStyle: function (value, row, index) {
                            return { css: { "color": "white" } }; // 设置字体颜色为红色
                        }
                    },
                    {
                        field: 'InspectionQty', title: '抽样数',
                        cellStyle: function (value, row, index) {
                            return { css: { "color": "white" } }; // 设置字体颜色为红色
                        }

                    },
                    {
                        field: 'DefectiveQty', title: '不良数', 
                        cellStyle: function (value, row, index) {
                            return { css: { "color": "white" } }; // 设置字体颜色为红色
                        }
                    },
                    {
                        field: 'DefectiveReason', title: '不良代码', 
                        cellStyle: function (value, row, index) {
                            return { css: { "color": "white" } }; // 设置字体颜色为红色
                        }
                    },
                    {
                        field: 'DefectiveRemark', title: '不良备注',
                        cellStyle: function (value, row, index) {
                            return { css: { "color": "white" } }; // 设置字体颜色为红色
                        }
                    }
                ],
                // 设置table布局为固定布局，这样每列会固定宽度
                tableStyle: "table-layout: fixed;",
                onLoadError: function (error) {
                    console.log(error);
                },
            });
            $("#exampleModal").modal('show');
        })
        .fail(function (data) {
            alert('error' + data);
        });
}


//********************************辅助工具*********************************************
// 在窗口大小改变时重新加载一次窗口
window.addEventListener('resize', () => {
    setTimeout(() => {
        window.location.reload();
    }, 100);
});

