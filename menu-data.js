const MENU_DATA =
{
    daily_favorites: [
      { id: 'b1', name: 'Plain Rice Pilau', price: 10000, badge: 'Daily Favorite', desc: 'Basmati Rice with meat, very tasty.', img: 'cafe images/katogo.jpg' },
      { id: 'b2', name: 'Crispy Chicken Wings', price: 12000, badge: 'Chef Favorite', desc: '4 pieces of wings, fries and bread. Served hot.', img: 'cafe images/englishbf.jpg' },
    ],
    daily_single: [
      { id: 'l1', name: 'Mubende Crunchy Burger', price: 15000, badge: "Best Seller", desc: 'Crispy Chicken burger, fries and small Pepsi; best seller in town.', img: 'cafe images/lusaniyamedium.jpg' },
    ],
    mains: [
      { id: 'm1', name: 'Sauced Fish', price: 25000, badge: 'VIP Single', desc: 'Fried fish in special sauce with plate of basmati rice.', img: 'cafe images/chickenwings.jpg' },
    ],
    daily_special: [
      { id: 'p1', name: 'Crunchy Duo', price: 20000, badge: 'Best Duo', desc: '2 pieces of fried chicken, fries, bread and a small Pepsi.', img: 'cafe images/pizzaveg.jpg' },
    ],
    family_group: [
      { id: 'c1', name: 'Mubende Family Feast', price: 30000, badge: '', desc: '4 pieces of chicken, large fries, 2 buns and 2 small Pepsis.', img: 'cafe images/latte.jpg' },
      { id: 'c2', name: 'Mubende Giant Box ', price: 65000, badge: 'Group VIP', desc: '8 pieces of fried chicken, large fries, 4 bread and a large Pepsi.', img: 'cafe images/espressosingle.jpg' },
    ],
    add_ons: [
      { id: 'sd7', name: 'Extra Bread', price: 1000, badge: '', desc: 'Tasty bread', img: 'cafe images/ginger.jpg' },
      { id: 'sd8', name: 'Extra Fries', price: 2000, badge: '', desc: 'Small or large fries available', img: 'cafe images/honey.jpg' },
      { id: 'sd7', name: 'Soda', price: 2000, badge: '', desc: 'Enter soda type in instructions box.', img: 'cafe images/ginger.jpg' },
    ] 
};

if (typeof module !== 'undefined') module.exports = MENU_DATA;