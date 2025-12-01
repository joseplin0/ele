/*
* @Author: Marte
* @Date:   2017-03-20 14:00:55
* @Last Modified by:   Marte
* @Last Modified time: 2017-03-22 16:08:01
*/

function init(){
    document.documentElement.style.fontSize=20*window.innerWidth/320+'px';
    //console.log(document.documentElement.style.fontSize);
}
init();

//window.addEventListener('orientationchange', init);
window.addEventListener('resize', init);
