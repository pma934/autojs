auto();
requestScreenCapture();

const { 出发, 通关 } = getConstant();

function run() {
  let Delay = 0;
  setInterval(() => {
    if (Delay) {
      Delay--;
      sleep(10000);
    } else if (屏幕找图(出发)) {
      Delay += 17; //delay2s，防止重复截图
    } else if (屏幕找图(通关)) {
      click(640, 900);
    }
  }, 1000);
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
    出发: {
      img: "./static/弹力果冻/出发.jpg",
      region: [1980, 880, 370, 150],
    },
    通关: {
      img: "./static/弹力果冻/通关.jpg",
      region: [400, 600, 1500, 100],
      willClick: false,
    },
  };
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
    threshold: threshold,
  });
  if (point) {
    if (saveName) {
      //保存图片
      console.log(dir + 获取时间() + saveName + ".jpg");
      images.save(captureImg, dir + saveName + 获取时间() + ".jpg", "jpg", 100);
    }
    if (willClick) {
      //点击
      click(
        point.x + img.width / 2 + 偏移(5),
        point.y + img.height / 2 + 偏移(5)
      );
    }
    img.recycle(); //回收图片
    captureImg.recycle(); //回收图片
    return true; //操作成功返回
  }
  img.recycle(); //回收图片
  captureImg.recycle(); //回收图片
  return false;
}

function 获取时间() {
  const d = new Date();
  return (
    ("00" + d.getMonth()).slice(-2) +
    ("00" + d.getDate()).slice(-2) +
    ("00" + d.getHours()).slice(-2) +
    ("00" + d.getMinutes()).slice(-2)
  );
}

function 偏移(n) {
  //±n防检测
  return Math.random() * 2 * n - n;
}

run();