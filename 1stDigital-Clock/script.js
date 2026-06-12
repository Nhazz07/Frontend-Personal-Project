function padZero(num){
    return num < 10 ? "0" + num : num;
}
function updateClock(){
    const now = new Date();

    // Time
    let hours = now.getHours();
    const minutes = padZero(now.getMinutes());
    const seconds = padZero(now.getSeconds());
    const period = hours >= 12? "PM" : "AM";

    // converrtt to 12 hour format
    hours = hours % 12 || 12;
    hours = padZero(hours);

    // inject in to dom
    document.getElementById("time").innerHTML = `${hours}<span class="colon">:</span>${minutes}<span class="colon">:</span>${seconds}`;
    document.getElementById("period").textContent = period;

    // date
    const days = ["Sunday","Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul","Aug", "Sep","Oct","Nov","Dec"];
    const dayName = days[now.getDay()];
    const monthName = months[now.getMonth()];
    const date = now.getDate();
    const year = now.getFullYear();

    document.getElementById("date").textContent = `${dayName}, ${monthName} ${date} ${year}`

}
setInterval(updateClock,1000)
updateClock();