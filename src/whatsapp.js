// Verilen numaraya, mesajı hazır yazılmış WhatsApp sohbeti açan bağlantı.
export const whatsappUrl = (phone, text) =>
  `https://wa.me/${phone.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`;
