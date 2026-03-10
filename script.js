const locations = [
    { city: "Hanoi, Vietnam", zone: "Asia/Ho_Chi_Minh", code: "VN", gmt: "GMT+07:00" },
    { city: "Yangon, Myanmar", zone: "Asia/Yangon", code: "MM", gmt: "GMT+06:30" },
    { city: "Seoul, Korea", zone: "Asia/Seoul", code: "KR", gmt: "GMT+09:00" },
    { city: "Tokyo, Japan", zone: "Asia/Tokyo", code: "JP", gmt: "GMT+09:00" },
    { city: "Singapore", zone: "Asia/Singapore", code: "SG", gmt: "GMT+08:00" },
    { city: "Kuala Lumpur, Malaysia", zone: "Asia/Kuala_Lumpur", code: "MY", gmt: "GMT+08:00" }
];

function updateClocks() {
    const container = document.getElementById('clock-container');
    const displayMode = document.getElementById('displayMode').value;
    
    // Tạo sẵn chuỗi HTML cho 12 con số của mặt đồng hồ
    let clockNumbersHtml = '';
    for (let i = 1; i <= 12; i++) {
        // Xoay thẻ div ra góc tương ứng (30 độ mỗi số), sau đó xoay ngược thẻ span lại để số đứng thẳng
        clockNumbersHtml += `
            <div class="clock-number" style="transform: rotate(${i * 30}deg);">
                <span style="transform: rotate(-${i * 30}deg);">${i}</span>
            </div>
        `;
    }
    
    // Clear nội dung cũ
    container.innerHTML = '';

    locations.forEach(loc => {
        const now = new Date();
        
        const timeString = now.toLocaleTimeString('en-GB', { timeZone: loc.zone, hour12: false });
        const dateString = now.toLocaleDateString('en-US', { timeZone: loc.zone, weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });

        const timeInZone = new Date(now.toLocaleString('en-US', { timeZone: loc.zone }));
        const seconds = timeInZone.getSeconds();
        const minutes = timeInZone.getMinutes();
        const hours = timeInZone.getHours();

        const secDeg = (seconds / 60) * 360;
        const minDeg = (minutes / 60) * 360 + (seconds / 60) * 6;
        const hourDeg = (hours / 12) * 360 + (minutes / 60) * 30;

        let digitalHtml = '';
        let analogHtml = '';

        if (displayMode === 'both' || displayMode === 'digital') {
            digitalHtml = `
                <div class="digital-time">${timeString}</div>
                <div class="date-text">${dateString}</div>
            `;
        }

        if (displayMode === 'both' || displayMode === 'analog') {
            analogHtml = `
                <div class="analog-clock">
                    ${clockNumbersHtml} <div class="hand hour-hand" style="transform: translateX(-50%) rotate(${hourDeg}deg)"></div>
                    <div class="hand min-hand" style="transform: translateX(-50%) rotate(${minDeg}deg)"></div>
                    <div class="hand sec-hand" style="transform: translateX(-50%) rotate(${secDeg}deg)"></div>
                </div>
            `;
        }

        const cardHtml = `
            <div class="col-md-4">
                <div class="clock-card text-center h-100 d-flex flex-column justify-content-center align-items-center">
                    <div class="country-name mb-1">${loc.code} ${loc.city}</div>
                    <div class="timezone-text">${loc.gmt}</div>
                    ${digitalHtml}
                    ${analogHtml}
                </div>
            </div>
        `;
        
        container.insertAdjacentHTML('beforeend', cardHtml);
    });
}

document.getElementById('displayMode').addEventListener('change', updateClocks);
setInterval(updateClocks, 1000);
updateClocks();