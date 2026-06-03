const hotels = [
    {
        id: 1,
        name: "The Grand Palace",
        location: "New York, USA",
        price: 189,
        rating: 4.8,
        image: "https://picsum.photos/id/1015/600/400",
        description: "Luxury hotel in the heart of Manhattan"
    },
    {
        id: 2,
        name: "Oceanview Resort",
        location: "Miami Beach, USA",
        price: 245,
        rating: 4.6,
        image: "https://picsum.photos/id/201/600/400",
        description: "Beachfront paradise with stunning ocean views"
    },
    {
        id: 3,
        name: "Mountain Lodge",
        location: "Aspen, USA",
        price: 320,
        rating: 4.9,
        image: "https://picsum.photos/id/315/600/400",
        description: "Cozy alpine retreat near ski slopes"
    },
    {
        id: 4,
        name: "Royal Heritage Hotel",
        location: "Paris, France",
        price: 280,
        rating: 4.7,
        image: "https://picsum.photos/id/870/600/400",
        description: "Elegant historic hotel near Eiffel Tower"
    }
];

function renderHotels() {
    const grid = document.getElementById('hotel-grid');
    grid.innerHTML = '';

    hotels.forEach(hotel => {
        const card = `
            <div class="hotel-card bg-white rounded-3xl overflow-hidden border border-gray-100 cursor-pointer" onclick="bookHotel(${hotel.id})">
                <img src="${hotel.image}" class="w-full h-64 object-cover">
                <div class="p-6">
                    <div class="flex justify-between items-start">
                        <div>
                            <h3 class="font-semibold text-xl">${hotel.name}</h3>
                            <p class="text-gray-500 text-sm">${hotel.location}</p>
                        </div>
                        <div class="text-right">
                            <div class="text-2xl font-bold text-blue-600">$${hotel.price}</div>
                            <div class="text-xs text-gray-500">per night</div>
                        </div>
                    </div>
                    
                    <div class="flex items-center gap-2 mt-4">
                        <span class="text-yellow-500">★</span>
                        <span class="font-medium">${hotel.rating}</span>
                    </div>
                    
                    <p class="text-sm text-gray-600 mt-3 line-clamp-2">${hotel.description}</p>
                    
                    <button onclick="event.stopImmediatePropagation(); bookHotel(${hotel.id})" 
                            class="mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-2xl font-medium">
                        Book Now
                    </button>
                </div>
            </div>
        `;
        grid.innerHTML += card;
    });
}

let selectedHotel = null;

function bookHotel(id) {
    selectedHotel = hotels.find(h => h.id === id);
    if (!selectedHotel) return;

    document.getElementById('modal-hotel-name').textContent = selectedHotel.name;
    document.getElementById('modal-hotel-image').innerHTML = `
        <img src="${selectedHotel.image}" class="w-full h-64 object-cover">
    `;
    document.getElementById('modal-price').textContent = `$${selectedHotel.price}/night`;

    const checkin = document.getElementById('checkin').value || "2026-06-10";
    const checkout = document.getElementById('checkout').value || "2026-06-15";
    
    document.getElementById('modal-checkin').textContent = checkin;
    document.getElementById('modal-checkout').textContent = checkout;

    const nights = 5; // Demo
    document.getElementById('modal-total').textContent = `$${(selectedHotel.price * nights)}`;

    document.getElementById('booking-modal').classList.remove('hidden');
    document.getElementById('booking-modal').classList.add('flex');
}

function closeModal() {
    document.getElementById('booking-modal').classList.add('hidden');
    document.getElementById('booking-modal').classList.remove('flex');
}

function confirmBooking() {
    alert(`🎉 Booking confirmed for ${selectedHotel.name}!\nThank you for choosing Hotels.com`);
    closeModal();
}

function searchHotels() {
    const location = document.getElementById('location').value.trim();
    if (location) {
        alert(`Searching hotels in: ${location}\n\n(Showing demo results)`);
    }
    renderHotels();
}

function toggleLogin() {
    alert("Sign in feature coming soon! (Demo)");
}

// Initialize
window.onload = () => {
    renderHotels();
    
    // Set default dates
    const today = new Date();
    const checkinDate = new Date(today);
    checkinDate.setDate(today.getDate() + 3);
    
    const checkoutDate = new Date(checkinDate);
    checkoutDate.setDate(checkinDate.getDate() + 5);
    
    document.getElementById('checkin').value = checkinDate.toISOString().split('T')[0];
    document.getElementById('checkout').value = checkoutDate.toISOString().split('T')[0];
};