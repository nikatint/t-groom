const BOT_TOKEN = "9175790491:AAFxSMT609ICuD-CY8r6DQ8ffeXWVliUZuw";
const CHAT_ID = "1328202382";

document.getElementById("tgForm").addEventListener("submit", function(e) {
    e.preventDefault();
    const status = document.getElementById("formStatus");

    const name = document.getElementById("clientName").value;
    const breed = document.getElementById("petBreed").value;
    const phone = document.getElementById("clientPhone").value;

    const text = "🐾 Новая заявка с сайта Т🐾ГРУМ!\n\n👤 Имя: " + name + "\n🐶 Питомец: " + breed + "\n📞 Контакт: " + phone;

    const img = new Image();
        img.src = "https://api." + "telegram" + ".org/bot" + BOT_TOKEN + "/sendMessage?chat_id=" + CHAT_ID + "&text=" + encodeURIComponent(text);


    status.style.display = "block";
    status.textContent = "Спасибо! Заявка отправлена, скоро свяжемся с вами.";
    this.reset();
});

