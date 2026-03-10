document.querySelectorAll('.product-card').forEach(card => {

    const created = new Date(card.dataset.created);
    const price = parseFloat(card.dataset.price);

    const badge = card.querySelector('.badge-new');
    const shipping = card.querySelector('.shipping-info');

    const today = new Date();
    const diffDays = (today - created) / (1000 * 60 * 60 * 24);

    // NOVINKA - iba ak produkt < 30 dní
    if (diffDays > 30) {
        badge.style.display = "none";
    }

    // DOPRAVA TEXT - iba ak cena < 50€
    if (price >= 50) {
        shipping.style.display = "none";
    }

});