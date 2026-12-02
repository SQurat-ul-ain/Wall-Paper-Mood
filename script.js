JavaScript


let wallpapers = [
    ["https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=600", "https://www.pinterest.com/pin/1062779212082050731/"],

    ["https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=600", "https://www.pinterest.com/pin/962011170416135310/"],

    ["https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600", "https://www.pinterest.com/pin/599541769185871246/"],

    ["https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=600", "https://www.pinterest.com/pin/1120340844800987077/"],

    ["https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=600", "https://www.pinterest.com/pin/896708975830587341/"],

    ["https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=600", "https://www.pinterest.com/pin/733172014381587769/"],

    ["https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600", "https://www.pinterest.com/pin/774759942192758687/"],
    
    ["https://images.unsplash.com/photo-1519681393784-d120267933ba?w=600", "https://www.pinterest.com/pin/774759942192758687/"],
];

let gallery = document.getElementById("gallery");

wallpapers.forEach(function(item) {
    gallery.innerHTML += `
        <a href="${item[1]}" target="_blank">
            <img src="${item[0]}">
        </a>
    `;
});

