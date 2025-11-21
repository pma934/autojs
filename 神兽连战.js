auto();
requestScreenCapture();

const { 拉帝欧斯, 卡璞哞哞, 龙卷云, 重设, 出发, 确认重设, 重设OK, 结算OK, 战斗中菜单, 战斗中AUTO, 获得金币, 再次对战, 选框弹出, 黄按钮1, 黄按钮2, 黄按钮3, 黄按钮4, 黄按钮5, 黄按钮6 } = getConstant();

const dir = './capture/';

function 刷神兽() {
    let 结算次数 = 0;
    let 战败次数 = 0;
    let 异常次数 = 0;
    let Delay = 0;
    let Nothing = 0;
    setInterval(() => {
        if (Delay) {
            Delay--;
            // console.log(Delay + (Delay % 2 === 0 ? '..' : '.'));
        } else if (屏幕找图(获得金币) && 屏幕找图(结算OK, '掉落_')) {
            Delay += 2; //delay2s，防止重复截图
            console.log('结算OK,第' + ++结算次数 + '次掉落');
        } else if (屏幕找图(重设OK)) {
            // console.log('重设OK');
        } else if (屏幕找图(确认重设)) {
            // console.log('确认重设');
        } else if (屏幕找图(重设)) {
            // console.log('重设');
        } else if (屏幕找图(出发)) {
            console.log('出发');
        } else if (屏幕找图(再次对战, '战败_')) {
            Delay += 2; //delay2s，防止重复截图
            console.log('第' + ++战败次数 + '次战败,再次对战');
        } else if (!屏幕找图(选框弹出) && 屏幕找图(战斗中AUTO) && 屏幕找图(战斗中菜单)) {
            Delay += 20; //战斗中，delay20s
            Nothing = 0; //清一下Nothing值，保证异常抓取的可靠性
            console.log('战斗中');
        } else if (屏幕找图(龙卷云)) {
            console.log('龙卷云');
        } else if (Nothing >= 10) {
            Nothing = 0;
            if (屏幕找图(黄按钮1, '异常1_') || 屏幕找图(黄按钮2, '异常2_') || 屏幕找图(黄按钮3, '异常3_') || 屏幕找图(黄按钮4, '异常4_') || 屏幕找图(黄按钮5, '异常5_') || 屏幕找图(黄按钮6, '异常6_')) {
                console.log('异常:' + ++异常次数);
            }
        } else {
            console.log('没找到' + ++Nothing);
        }
    }, 1000)
}

// 获取常量
function getConstant() {
    // 图片常量
    // const xxx = {
    //     img, //图片
    //     region,  //搜索区域，默认[0,0]，即满屏
    //     threshold,   //相似度,默认0.9
    //     willClick,   //是否点击,默认true
    // }
    return {
        龙卷云: {
            img: './static/龙卷云.png',
            region: [600, 875, 400, 820],
        },
        拉帝欧斯: {
            img: './static/拉帝欧斯.png',
            region: [600, 875, 400, 820],
        },
        卡璞哞哞: {
            img: './static/卡璞哞哞.png',
            region: [600, 875, 400, 820],
        },
        重设: {
            img: './static/重设.png',
            region: [350, 2240, 400, 125],
        },
        出发: {
            img: './static/出发.png',
            region: [430, 2250, 220, 120],
        },
        确认重设: {
            img: './static/确认重设.png',
            region: [670, 1700, 220, 120],
        },
        重设OK: {
            img: './static/重设OK.png',
            region: [440, 1520, 220, 120],
        },
        结算OK: {
            img: './static/结算OK.png',
            region: [430, 2250, 220, 120],
        },
        战斗中菜单: {
            img: './static/战斗中菜单.png',
            region: [10, 105, 115, 100],
            willClick: false,
        },
        战斗中AUTO: {
            img: './static/战斗中AUTO.png',
            region: [900, 110, 155, 75],
            willClick: false,
        },
        获得金币: {
            img: './static/获得金币.png',
            region: [20, 180, 290, 110],
        },
        再次对战: {
            img: './static/再次对战.png',
            region: [660, 2040, 230, 80]
        },
        选框弹出: {
            img: './static/选框弹出.png',
            willClick: false,
        },
        黄按钮1: {
            img: './static/黄按钮1.png',
        },
        黄按钮2: {
            img: './static/黄按钮2.png',
        },
        黄按钮3: {
            img: './static/黄按钮3.png',
        },
        黄按钮4: {
            img: './static/黄按钮4.png',
        },
        黄按钮5: {
            img: './static/黄按钮5.png',
        },
        黄按钮6: {
            img: './static/黄按钮6.png',
        },
        错误: {

        }
    }
}

function 屏幕找图(obj, saveName) {
    //参数
    const img = images.read(obj.img);
    const region = obj.region || [0, 0];
    const threshold = obj.threshold || 0.9;
    const willClick = obj.willClick === undefined ? true : willClick;
    //截图
    const captureImg = captureScreen();
    var point = findImage(captureImg, img, {
        region: region,
        threshold: threshold
    });
    if (point) {
        if (saveName) {
            console.log(dir + 获取时间() + saveName + '.jpg')
            images.save(captureImg, dir + saveName + 获取时间() + '.jpg', "jpg", 100);
        }
        // console.log(point.x + img.width / 2 + 偏移(5), point.y + img.height / 2 + 偏移(5));
        if (willClick) {
            click(point.x + img.width / 2 + 偏移(5), point.y + img.height / 2 + 偏移(5));
        }
        img.recycle() //回收图片
        captureImg.recycle() //回收图片
        return true; //操作成功返回
    }
    // console.log('没找到');
    img.recycle() //回收图片
    captureImg.recycle(); //回收图片
    return false;
}

function 获取时间() {
    const d = new Date();
    return ('00' + d.getMonth()).slice(-2) + ('00' + d.getDate()).slice(-2) + ('00' + d.getHours()).slice(-2) + ('00' + d.getMinutes()).slice(-2);
}

function 偏移(n) { //±n防检测
    return Math.random() * 2 * n - n;
}

刷神兽()
