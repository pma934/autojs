auto();
requestScreenCapture();

const { 黄按钮1, 黄按钮2, 黄按钮3, 黄按钮4, 黄按钮5, 黄按钮6 } = getConstant();

const dir = './capture/';

function 刷计时() {
    let time = 0;
    setInterval(() => {
        time++
        if (time > 10) {
            time = 0
            const captureImg = captureScreen();
            屏幕找图(captureImg, 黄按钮1) || 屏幕找图(captureImg, 黄按钮2) || 屏幕找图(captureImg, 黄按钮3) || 屏幕找图(captureImg, 黄按钮4) || 屏幕找图(captureImg, 黄按钮5) || 屏幕找图(captureImg, 黄按钮6)
            captureImg.recycle() //回收图片
        } else {
            click(660 + 偏移(5), 2300 + 偏移(5));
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
        拉帝欧斯: {
            img: './static/拉帝欧斯.png',
            region: [645, 1169, 400, 250],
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
        }
    }
}

function 屏幕找图(captureImg, obj, saveName) {
    //参数
    const img = images.read(obj.img);
    const region = obj.region || [0, 0];
    const threshold = obj.threshold || 0.9;
    const willClick = obj.willClick === undefined ? true : willClick;
    //截图
    // const captureImg = captureScreen();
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
        // captureImg.recycle() //回收图片
        return true; //操作成功返回
    }
    // console.log('没找到');
    img.recycle() //回收图片
    // captureImg.recycle(); //回收图片
    return false;
}

function 获取时间() {
    const d = new Date();
    return ('00' + d.getMonth()).slice(-2) + ('00' + d.getDate()).slice(-2) + ('00' + d.getHours()).slice(-2) + ('00' + d.getMinutes()).slice(-2);
}

function 偏移(n) { //±n防检测
    return Math.random() * 2 * n - n;
}

刷计时()
