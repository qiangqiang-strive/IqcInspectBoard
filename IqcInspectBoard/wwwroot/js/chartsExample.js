function barNewCharthuanA5(data, titleName) {
    var chartDom = document.getElementById('huanA5');
    var myChart = echarts.init(chartDom);
    var option;

    var d = data;

    var SFISdata = d.SFISRate;  // 假设 SFISRate 是一个数组，包含百分比或者数据
    var SFISValue = SFISdata || '0';  // 如果 SFISRate 没有数据，显示 'NA'

    option = {
        title: {
            text: titleName,  // 替换为你的标题
            left: 'center',
            top: 5,
            textStyle: {
                fontSize: '1.2rem',   // 设置字体大小
                color: 'white',    // 设置字体颜色为白色
                fontWeight: 'bolder'  // 设置字体加粗
            }
        },
        tooltip: {
            trigger: 'item'
        },
        //legend: {
        //    bottom: '0%',  // 图例位置在底部
        //    left: 'center',  // 图例居中
        //    textStyle: {
        //        color: 'white',  // 图例文字颜色为白色
        //        fontWeight: 'bolder'  // 图例文字加粗
        //    }
        //},
        series: [
            {
                name: 'Access From',
                type: 'pie',
                radius: ['40%', '70%'],
                center: ['50%', '55%'],
                avoidLabelOverlap: false,
                label: {
                    show: false,  // 显示数据标签
                    position: 'outside',  // 数据标签显示在圆环外部
                    color: 'white',  // 数据标签颜色为白色
                    fontWeight: 'bolder',  // 数据标签字体加粗
                    fontSize: 12  // 数据标签字体大小（可以根据需要调整）
                },
                emphasis: {
                    label: {
                        show: true,
                        fontSize: 20,  // 高亮时数据标签字体大小
                        fontWeight: 'bold',
                        color: 'white'  // 高亮时字体颜色为白色
                    }
                },
                labelLine: {
                    show: true,  // 显示连接线
                    lineStyle: {
                        color: 'white'  // 连接线颜色为白色
                    }
                },
                data: [
                    {
                        value: SFISValue,
                        name: 'Search Engine',
                        itemStyle: {
                            color: '#01b59c'  // 绿色 (LimeGreen)
                        }
                    },
                    {
                        value: 100 - SFISValue,
                        name: 'Direct',
                        itemStyle: {
                            color: '#ff0000'  // 灰色 (DarkGray)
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
                    text: SFISValue == '100' ? SFISValue + '%' : SFISValue.toFixed(1) + '%', // 根据条件判断显示 'NA'、'0%' 或 shu2 百分比

                    fill: 'white', // 字体颜色
                    font: 'bold 15px sans-serif'
                }
            },

        ]
    });
}


function barNewCharthuanA6(data, titleName) {
    var chartDom = document.getElementById('huanA6');
    var myChart = echarts.init(chartDom);
    var option;

    var d = data;

    var SAPSdata = d.SAPRate;
    var SAPValue = SAPSdata * 100 || '0';

    option = {
        title: {
            text: titleName,  // 替换为你的标题
            left: 'center',
            top: 5,
            textStyle: {
                fontSize: '1.2rem',   // 设置字体大小
                color: 'white',    // 设置字体颜色为白色
                fontWeight: 'bolder'  // 设置字体加粗
            }
        },
        tooltip: {
            trigger: 'item'
        },
        //legend: {
        //    bottom: '0%',  // 图例位置在底部
        //    left: 'center',  // 图例居中
        //    textStyle: {
        //        color: 'white',  // 图例文字颜色为白色
        //        fontWeight: 'bolder'  // 图例文字加粗
        //    }
        //},
        series: [
            {
                name: 'Access From',
                type: 'pie',
                radius: ['40%', '70%'],
                center: ['50%', '55%'],
                avoidLabelOverlap: false,
                label: {
                    show: false,  // 显示数据标签
                    position: 'outside',  // 数据标签显示在圆环外部
                    color: 'white',  // 数据标签颜色为白色
                    fontWeight: 'bolder',  // 数据标签字体加粗
                    fontSize: 12  // 数据标签字体大小（可以根据需要调整）
                },
                emphasis: {
                    label: {
                        show: true,
                        fontSize: 20,  // 高亮时数据标签字体大小
                        fontWeight: 'bold',
                        color: 'white'  // 高亮时字体颜色为白色
                    }
                },
                labelLine: {
                    show: true,  // 显示连接线
                    lineStyle: {
                        color: 'white'  // 连接线颜色为白色
                    }
                },
                data: [
                    {
                        value: SAPValue,
                        name: 'Search Engine',
                        itemStyle: {
                            color: '#01b59c'  // 绿色 (LimeGreen)
                        }
                    },
                    {
                        value: 100 - SAPValue,
                        name: 'Direct',
                        itemStyle: {
                            color: '#ff0000'  // 灰色 (DarkGray)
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
                    text: SAPValue === 100 ? SAPValue + '%' : (SAPValue === -100 ? 'NA' : SAPValue.toFixed(1) + '%'), // 根据条件判断显示 'NA'、'0%' 或 shu2 百分比

                    fill: 'white', // 字体颜色
                    font: 'bold 15px sans-serif'
                }
            },

        ]
    });
}


function barNewChartA8(data, titleName) {
    var chartDom = document.getElementById('huanA8');
    var myChart = echarts.init(chartDom);
    var option;

    var d = data;
    var Data = d.SAPState;

    var seriesData = Data.map((value, index) => {
        if (index === 6 && value > 0) {
            return {
                value: value,
                itemStyle: {
                    color: '#ee6666'  // 如果N+6的值大于0，设置颜色为红色
                }
            };
        } else {
            return {
                value: value,
                itemStyle: {
                    color: '#5b9bd5'  // 默认颜色
                }
            };
        }
    });

    // 计算数据中的最大值
    var maxDataValue = Math.max(...Data);  // 获取数据中的最大值
    var yAxisMaxValue = Math.round(maxDataValue * 8 / 6);  // 设置 y 轴最大值为最大数据值的二分之一

    option = {
        title: {
            text: titleName,  // 替换为你的标题
            left: 'center',
            textStyle: {
                fontSize: '1.2rem',   // 设置字体大小
                color: 'white',    // 设置字体颜色为白色
                fontWeight: 'bolder'  // 设置字体加粗
            }
        },
        grid: {
            left: '10%',   // 设置图表左侧边距
            right: '10%',  // 设置图表右侧边距
            bottom: '15%', // 设置图表底部边距
            top: '10%'     // 设置图表顶部边距
        },
        xAxis: {
            type: 'category',
            data: ['N', 'N+1', 'N+2', 'N+3', 'N+4', 'N+5', 'N+6'],
            axisLabel: {
                color: 'white',  // 设置 x 轴标签字体颜色为白色
                fontWeight: 'bolder',  // 加粗 x 轴标签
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
            max: yAxisMaxValue,  // 设置 y 轴的最大值为最大数据值的二分之一
            axisLabel: {
                color: 'white',  // 设置 y 轴标签字体颜色为白色
                fontWeight: 'bolder',  // 加粗 y 轴标签
            },
            axisLine: {
                lineStyle: {
                    color: 'white',  // 设置 y 轴线颜色为白色
                    width: 2  // 设置 y 轴线宽度
                }
            },
            splitLine: {
                show: false  // 去掉 y 轴的分割线
            }
        },
        series: [
            {
                data: seriesData,
                type: 'bar',
                itemStyle: {
                    color: '#5b9bd5'  // 设置柱子的颜色
                },
                label: {
                    show: true,  // 显示数据标签
                    position: 'top',  // 设置标签显示在顶部
                    color: 'white',  // 设置标签字体颜色为白色
                    fontWeight: 'bolder'  // 设置标签字体加粗
                }
            }
        ]
    };

    option && myChart.setOption(option);
}


function barNewChartA81(data, titleName) {
    var chartDom = document.getElementById('huanA8');
    var myChart = echarts.init(chartDom);
    var option;

    var d = data;
    var Data = d.SFISState;

    // 计算数据中的最大值
    var maxDataValue = Math.max(...Data);  // 获取数据中的最大值
    var yAxisMaxValue = Math.round(maxDataValue * 8 / 6);  // 设置 y 轴最大值为最大数据值的二分之一

    var seriesData = Data.map((value, index) => {
        if (index === 5 && value > 0) {
            return {
                value: value,
                itemStyle: {
                    color: '#ee6666'  // 如果N+5的值大于0，设置颜色为红色
                }
            };
        } else {
            return {
                value: value,
                itemStyle: {
                    color: '#5b9bd5'  // 默认颜色
                }
            };
        }
    });

    option = {
        title: {
            text: titleName,  // 替换为你的标题
            left: 'center',
            textStyle: {
                fontSize: '1.2rem',   // 设置字体大小
                color: 'white',    // 设置字体颜色为白色
                fontWeight: 'bolder'  // 设置字体加粗
            }
        },
        grid: {
            left: '10%',   // 设置图表左侧边距
            right: '10%',  // 设置图表右侧边距
            bottom: '15%', // 设置图表底部边距
            top: '10%'     // 设置图表顶部边距
        },
        xAxis: {
            type: 'category',
            data: ['N+1', 'N+2', 'N+3', 'N+4', 'N+5', 'N+6'],
            axisLabel: {
                color: 'white',  // 设置 x 轴标签字体颜色为白色
                fontWeight: 'bolder',  // 加粗 x 轴标签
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
            max: yAxisMaxValue,  // 设置 y 轴的最大值为最大数据值的二分之一
            axisLabel: {
                color: 'white',  // 设置 y 轴标签字体颜色为白色
                fontWeight: 'bolder',  // 加粗 y 轴标签
            },
            axisLine: {
                lineStyle: {
                    color: 'white',  // 设置 y 轴线颜色为白色
                    width: 2  // 设置 y 轴线宽度
                }
            },
            splitLine: {
                show: false  // 去掉 y 轴的分割线
            }
        },
        series: [
            {
                data: seriesData,
                type: 'bar',
                //itemStyle: {
                //    color: '#5b9bd5'  // 设置柱子的颜色
                //},
                label: {
                    show: true,  // 显示数据标签
                    position: 'top',  // 设置标签显示在顶部
                    color: 'white',  // 设置标签字体颜色为白色
                    fontWeight: 'bolder'  // 设置标签字体加粗
                }
            }
        ]
    };

    option && myChart.setOption(option);
}

function inputUncheckedTrendChart(data, titleName) {
    var chartDom = document.getElementById('uncheckedTrendChart');
    var myChart = echarts.init(chartDom);
    var dataValue = data;
    var option;

    option = {
        title: {
            text: 'Stacked Line'
        },
        legend: {
            data: ['Email', 'Union Ads']
        },
        grid: {
            left: '3%',
            right: '4%',
            bottom: '3%',
            containLabel: true
        },
        toolbox: {
            feature: {
                saveAsImage: {}
            }
        },
        xAxis: {
            type: 'category',
            boundaryGap: false,
            data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
        },
        yAxis: {
            type: 'value'
        },
        series: [
            {
                name: 'Email',
                type: 'line',
                stack: 'Total',
                data: [120, 132, 101, 134, 90, 230, 210]
            },
            {
                name: 'Union Ads',
                type: 'line',
                stack: 'Total',
                data: [220, 182, 191, 234, 290, 330, 310]
            }
        ]
    };
    option && myChart.setOption(option);
}




//function inputMEpieChart(data, titleName) {
//    var chartDom = document.getElementById('mePieChart');
//    var myChart = echarts.init(chartDom);

//    var dataValue = data || -100;

//    var option = {
//        title: {
//            text: titleName,  // 替换为你的标题
//            left: 'center',
//            top: 1,
//            textStyle: {
//                fontSize: '0.8rem',   // 设置字体大小
//                color: 'white',    // 设置字体颜色为白色
//                fontWeight: 'bolder'  // 设置字体加粗
//            }
//        },
//        tooltip: {
//            trigger: 'item'
//        },
//        series: [
//            {
//                name: 'Access From',
//                type: 'pie',
//                radius: ['40%', '80%'],
//                center: ['50%', '55%'],
//                avoidLabelOverlap: false,
//                label: {
//                    show: false,  // 显示数据标签
//                    position: 'outside',  // 数据标签显示在圆环外部
//                    color: 'white',  // 数据标签颜色为白色
//                    fontWeight: 'bolder',  // 数据标签字体加粗
//                    fontSize: 12  // 数据标签字体大小（可以根据需要调整）
//                },
//                emphasis: {
//                    label: {
//                        show: true,
//                        fontSize: 20,  // 高亮时数据标签字体大小
//                        fontWeight: 'bold',
//                        color: 'white'  // 高亮时字体颜色为白色
//                    }
//                },
//                labelLine: {
//                    show: true,  // 显示连接线
//                    lineStyle: {
//                        color: 'white'  // 连接线颜色为白色
//                    }
//                },
//                data: [
//                    {
//                        value: dataValue,
//                        name: 'Search Engine',
//                        itemStyle: {
//                            color: '#01b59c'  // 绿色 (LimeGreen)
//                        }
//                    },
//                    {
//                        value: 100 - dataValue,
//                        name: 'Direct',
//                        itemStyle: {
//                            color: '#ff0000'  // 灰色 (DarkGray)
//                        }
//                    }

//                ]
//            }
//        ]
//    };

//    option && myChart.setOption(option);

//    myChart.setOption({
//        graphic: [
//            {
//                type: 'text',
//                left: 'center',
//                top: '50%',
//                style: {
//                    text: dataValue == 100 ? dataValue + '%' : (dataValue == -100 ? 'NA' : dataValue + '%'), // 根据条件判断显示 'NA'、'0%' 或 shu2 百分比

//                    fill: 'white', // 字体颜色
//                    font: 'bold 15px sans-serif'
//                }
//            },

//        ]
//    });
//}

//function inputPCBpieChart(data, titleName) {
//    var chartDom = document.getElementById('pcbPieChart');
//    var myChart = echarts.init(chartDom);
//    var dataValue = data || -100;

//    var option = {
//        title: {
//            text: titleName,  // 替换为你的标题
//            left: 'center',
//            top: 1,
//            textStyle: {
//                fontSize: '0.8rem',   // 设置字体大小
//                color: 'white',    // 设置字体颜色为白色
//                fontWeight: 'bolder'  // 设置字体加粗
//            }
//        },
//        tooltip: {
//            trigger: 'item'
//        },
//        series: [
//            {
//                name: 'Access From',
//                type: 'pie',
//                radius: ['40%', '80%'],
//                center: ['50%', '55%'],
//                avoidLabelOverlap: false,
//                label: {
//                    show: false,  // 显示数据标签
//                    position: 'outside',  // 数据标签显示在圆环外部
//                    color: 'white',  // 数据标签颜色为白色
//                    fontWeight: 'bolder',  // 数据标签字体加粗
//                    fontSize: 12  // 数据标签字体大小（可以根据需要调整）
//                },
//                emphasis: {
//                    label: {
//                        show: true,
//                        fontSize: 20,  // 高亮时数据标签字体大小
//                        fontWeight: 'bold',
//                        color: 'white'  // 高亮时字体颜色为白色
//                    }
//                },
//                labelLine: {
//                    show: true,  // 显示连接线
//                    lineStyle: {
//                        color: 'white'  // 连接线颜色为白色
//                    }
//                },
//                data: [
//                    {
//                        value: dataValue,
//                        name: 'Search Engine',
//                        itemStyle: {
//                            color: '#01b59c'  // 绿色 (LimeGreen)
//                        }
//                    },
//                    {
//                        value: 100 - dataValue,
//                        name: 'Direct',
//                        itemStyle: {
//                            color: '#ff0000'  // 灰色 (DarkGray)
//                        }
//                    }

//                ]
//            }
//        ]
//    };

//    option && myChart.setOption(option);

//    myChart.setOption({
//        graphic: [
//            {
//                type: 'text',
//                left: 'center',
//                top: '50%',
//                style: {
//                    text: dataValue == 100 ? dataValue + '%' : (dataValue == -100 ? 'NA' : dataValue + '%'), // 根据条件判断显示 'NA'、'0%' 或 shu2 百分比

//                    fill: 'white', // 字体颜色
//                    font: 'bold 15px sans-serif'
//                }
//            },

//        ]
//    });
//}

//function inputPACKINGpieChart(data, titleName) {
//    var chartDom = document.getElementById('packingPieChart');
//    var myChart = echarts.init(chartDom);
//    var dataValue = data || -100;

//    var option = {
//        title: {
//            text: titleName,  // 替换为你的标题
//            left: 'center',
//            top: 1,
//            textStyle: {
//                fontSize: '0.8rem',   // 设置字体大小
//                color: 'white',    // 设置字体颜色为白色
//                fontWeight: 'bolder'  // 设置字体加粗
//            }
//        },
//        tooltip: {
//            trigger: 'item'
//        },
//        series: [
//            {
//                name: 'Access From',
//                type: 'pie',
//                radius: ['40%', '80%'],
//                center: ['50%', '55%'],
//                avoidLabelOverlap: false,
//                label: {
//                    show: false,  // 显示数据标签
//                    position: 'outside',  // 数据标签显示在圆环外部
//                    color: 'white',  // 数据标签颜色为白色
//                    fontWeight: 'bolder',  // 数据标签字体加粗
//                    fontSize: 12  // 数据标签字体大小（可以根据需要调整）
//                },
//                emphasis: {
//                    label: {
//                        show: true,
//                        fontSize: 20,  // 高亮时数据标签字体大小
//                        fontWeight: 'bold',
//                        color: 'white'  // 高亮时字体颜色为白色
//                    }
//                },
//                labelLine: {
//                    show: true,  // 显示连接线
//                    lineStyle: {
//                        color: 'white'  // 连接线颜色为白色
//                    }
//                },
//                data: [
//                    {
//                        value: dataValue,
//                        name: 'Search Engine',
//                        itemStyle: {
//                            color: '#01b59c'  // 绿色 (LimeGreen)
//                        }
//                    },
//                    {
//                        value: 100 - dataValue,
//                        name: 'Direct',
//                        itemStyle: {
//                            color: '#ff0000'  // 灰色 (DarkGray)
//                        }
//                    }

//                ]
//            }
//        ]
//    };

//    option && myChart.setOption(option);

//    myChart.setOption({
//        graphic: [
//            {
//                type: 'text',
//                left: 'center',
//                top: '50%',
//                style: {
//                    text: dataValue == 100 ? dataValue + '%' : (dataValue == -100 ? 'NA' : dataValue + '%'), // 根据条件判断显示 'NA'、'0%' 或 shu2 百分比

//                    fill: 'white', // 字体颜色
//                    font: 'bold 15px sans-serif'
//                }
//            },

//        ]
//    });
//}