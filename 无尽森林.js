"auto";

events.observeKey();

var task = task2;

events.onKeyDown("volume_down", function(event){
    if(task == task1){
        task = task2;
    }else{
        task = task1;
    }
});

function task1(){
    // press(2050, 850, 820);
    toast("任务1");
}

function task2(){
    toast("任务2");
}

setInterval(()=>{
    task();
},20)