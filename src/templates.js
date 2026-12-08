// 15 occasions, ~50 ready-made templates in different styles. Everything stays editable.
export const OCC = {
  wedding: { n: 'Wedding', e: '💍', t: { tag: 'With the blessings of our families', head: 'Wedding Invitation', names: 'Aarav & Meera', msg: 'We joyfully invite you to celebrate our wedding and bless the couple.' } },
  engagement: { n: 'Engagement', e: '💑', t: { tag: 'Join us as we celebrate', head: 'Engagement Ceremony', names: 'Aarav & Meera', msg: 'Please join us as we exchange rings and begin our journey together.' } },
  reception: { n: 'Reception', e: '🥂', t: { tag: 'Together with their families', head: 'Wedding Reception', names: 'Aarav & Meera', msg: 'Join us for an evening of dinner, music and celebration.' } },
  sangeet: { n: 'Sangeet', e: '🎶', t: { tag: 'Let the celebrations begin', head: 'Sangeet Night', names: 'Aarav & Meera', msg: 'An evening of music, dance and masti. Come ready to dance!' } },
  haldi: { n: 'Haldi', e: '🌼', t: { tag: 'An auspicious morning', head: 'Haldi Ceremony', names: 'Aarav & Meera', msg: 'Join us for turmeric, laughter and blessings. Wear something yellow!' } },
  mehendi: { n: 'Mehendi', e: '🌿', t: { tag: 'An afternoon of henna', head: 'Mehendi Ceremony', names: 'Aarav & Meera', msg: 'Join us for henna, music and lots of laughter.' } },
  cocktail: { n: 'Cocktail party', e: '🍸', t: { tag: 'You are invited', head: 'Cocktail Party', names: 'An evening to remember', msg: 'Cocktails, music and good company. Dress to impress.' } },
  birthday: { n: 'Birthday', e: '🎂', t: { tag: 'Let’s celebrate', head: 'Birthday Party', names: 'Rohan turns 30!', msg: 'Good food, good people and a very good time. Please join us!' } },
  kids: { n: 'Kids’ birthday', e: '🎈', t: { tag: 'You’re invited to', head: 'Birthday Party', names: 'Aanya turns 5!', msg: 'Cake, games and lots of fun. Please join us!' } },
  baby: { n: 'Baby shower', e: '🍼', t: { tag: 'Little one on the way', head: 'Baby Shower', names: 'Meera & Aarav', msg: 'Please join us to shower the parents-to-be with love and blessings.' } },
  anniversary: { n: 'Anniversary', e: '❤️', t: { tag: 'Celebrating love', head: 'Anniversary Celebration', names: '25 Years Together', msg: 'Join us as we celebrate a lifetime of love, laughter and togetherness.' } },
  housewarming: { n: 'Housewarming', e: '🏠', t: { tag: 'Griha Pravesh', head: 'Housewarming', names: 'Our New Home', msg: 'We would be delighted to have you bless our new home with your presence.' } },
  festival: { n: 'Festival', e: '🪔', t: { tag: 'Wishing you light and joy', head: 'Festival Celebration', names: 'Diwali Party', msg: 'Join us for lights, sweets, music and good company.' } },
  gathering: { n: 'Gathering', e: '🏡', t: { tag: 'Come together', head: 'Get-together', names: 'You’re invited!', msg: 'We’d love to have you with us. Come relax and catch up.' } },
  graduation: { n: 'Graduation', e: '🎓', t: { tag: 'Celebrating the Class of 2027', head: 'Graduation Party', names: 'Meera Rao', msg: 'We are so proud! Join us to celebrate this big achievement.' } },
}

// T(name, style tag, [bg1, bg2, text, accent, soft text], overrides)
const T = (n, tag, c, o = {}) => ({ n, tag, s: { bg1: c[0], bg2: c[1], ink: c[2], acc: c[3], soft: c[4], lay: 'center', bgk: 'grad', orn: 'none', frame: 'single', hf: 'Playfair Display', nf: 'Great Vibes', bf: 'Poppins', nm: 'script', ty: 172, card: '#fffaf0', dark: '#3b2a2a', acc2: c[0], fl: c[3], lf: '#6f9a7e', ...o } })

export const TPL = {
  wedding: [
    T('Royal Maroon', 'Traditional', ['#5a0f1f', '#8e1b34', '#fff4dc', '#f2c14e', '#f0c9b8'], { orn: 'mandala', frame: 'double' }),
    T('Blush Garden', 'Floral', ['#fff6f2', '#f6d6d6', '#5a2a2f', '#b76e79', '#8a5a5f'], { bgk: 'wash', orn: 'bloom', frame: 'none', hf: 'Cormorant Garamond', nf: 'Allura', fl: '#e8a0b4', lf: '#7f9f86' }),
    T('Greenery Arch', 'Greenery', ['#2f5d50', '#1c3a33', '#fbf5e8', '#e9c46a', '#b9d3c8'], { lay: 'arch', bgk: 'solid', orn: 'leaves', frame: 'none', hf: 'Cinzel', card: '#fbf7ee', dark: '#2c3a33', acc2: '#2f5d50', lf: '#88b79a', fl: '#e9c46a' }),
    T('Modern Mono', 'Modern', ['#f4f1ec', '#e6e1d8', '#1c1c1c', '#b08d57', '#6b6b6b'], { lay: 'left', bgk: 'solid', hf: 'Bebas Neue', nm: 'caps', bf: 'Josefin Sans' }),
    T('Mughal Paisley', 'Traditional', ['#0f2a3d', '#17506a', '#fdf6e3', '#e6c067', '#a9c6d3'], { orn: 'paisley', frame: 'double', hf: 'Cinzel', nf: 'Parisienne' }),
    T('Peach Split', 'Elegant', ['#c75b4a', '#e8956f', '#fff4ea', '#ffe3b0', '#ffd9c4'], { lay: 'split', orn: 'bloom', frame: 'none', card: '#fff8f0', dark: '#4a2c26', acc2: '#c75b4a', fl: '#ffd5a5', lf: '#9bbfa4', hf: 'DM Serif Display', nf: 'Allura' }),
  ],
  engagement: [
    T('Ring Ceremony', 'Floral', ['#fff3f0', '#ffd9d2', '#5a2a30', '#c9808a', '#8a5a60'], { bgk: 'wash', orn: 'bloom', frame: 'none', hf: 'Cormorant Garamond', nf: 'Allura', fl: '#f0a8b8', lf: '#8fae95' }),
    T('Rose Gold Modern', 'Modern', ['#2b2024', '#4a3238', '#fbeee9', '#e3a592', '#c9aaa0'], { lay: 'left', hf: 'Josefin Sans', nm: 'caps', bf: 'Josefin Sans' }),
    T('Classic Ivory', 'Elegant', ['#f6efe4', '#eadfcb', '#3b2f2f', '#b08d57', '#7a6a5a'], { lay: 'arch', bgk: 'solid', orn: 'bloom', frame: 'none', card: '#fffaf1', dark: '#3b2f2f', acc2: '#8a6a3a', fl: '#e7b8a8', lf: '#8fa58a' }),
    T('Midnight Rings', 'Night', ['#14213d', '#27396b', '#fdf6e3', '#f2c14e', '#b8c4e8'], { orn: 'stars', frame: 'double', nf: 'Parisienne' }),
  ],
  reception: [
    T('Midnight Gold', 'Night', ['#0f2a3d', '#17506a', '#fdf6e3', '#e6c067', '#a9c6d3'], { orn: 'deco', frame: 'double' }),
    T('Champagne Wash', 'Floral', ['#fbeee6', '#f1d3c4', '#4a2c2a', '#b08968', '#8a6a5c'], { bgk: 'wash', orn: 'bloom', frame: 'none', hf: 'Cormorant Garamond', nf: 'Sacramento', fl: '#e9b8a0', lf: '#a3b18a' }),
    T('Starlit Navy', 'Night', ['#1b1f4b', '#343a8a', '#f4f4ff', '#e6d28a', '#aab0e0'], { lay: 'left', orn: 'stars', hf: 'Cinzel', nf: 'Allura' }),
    T('Ivory Arch', 'Elegant', ['#efe6d8', '#e2d4bf', '#3b2f2f', '#a1785a', '#7a6a5a'], { lay: 'arch', bgk: 'solid', orn: 'bloom', frame: 'none', card: '#fffaf1', dark: '#3b2f2f', acc2: '#8c5e45', fl: '#d9a28f', lf: '#8fa58a', nf: 'Allura' }),
  ],
  sangeet: [
    T('Magenta Sunset', 'Playful', ['#8a1c6e', '#e0475b', '#ffffff', '#ffd166', '#ffd0e6'], { orn: 'notes', frame: 'double', nf: 'Dancing Script' }),
    T('Peacock Paisley', 'Traditional', ['#04393b', '#0b7a75', '#fff8e7', '#ffc857', '#a8e0d8'], { lay: 'split', orn: 'paisley', frame: 'none', card: '#fff8e7', dark: '#0b3b3b', acc2: '#0b7a75', hf: 'Abril Fatface' }),
    T('Neon Night', 'Night', ['#1a0536', '#4a1d96', '#ffffff', '#ff4fd8', '#d9b8ff'], { bgk: 'dots', orn: 'notes', hf: 'Bebas Neue', nm: 'caps', bf: 'Montserrat' }),
    T('Retro Sunburst', 'Playful', ['#ff7a45', '#ffb347', '#3b0a2a', '#fff7d6', '#5a1a3a'], { bgk: 'sun', orn: 'notes', frame: 'beads', hf: 'Abril Fatface', nf: 'Pacifico' }),
  ],
  haldi: [
    T('Marigold Garland', 'Traditional', ['#ffd84d', '#ffb300', '#4d2f00', '#b45309', '#7a4a00'], { orn: 'flowers', frame: 'double' }),
    T('Lemon Wash', 'Floral', ['#fffbe0', '#fff0a8', '#5a4300', '#d98f00', '#8a6a1d'], { bgk: 'wash', orn: 'bloom', frame: 'none', hf: 'Cormorant Garamond', nf: 'Allura', fl: '#ffc933', lf: '#8fb05a' }),
    T('Sunny Dots', 'Playful', ['#ffe27a', '#ffc533', '#4d2f00', '#c2410c', '#7a4a00'], { bgk: 'dots', orn: 'flowers', hf: 'Fredoka', nf: 'Pacifico' }),
    T('Turmeric Split', 'Elegant', ['#e89a00', '#ffb81f', '#fff7dc', '#fff3b0', '#ffe7a3'], { lay: 'split', orn: 'flowers', frame: 'none', card: '#fffaf0', dark: '#4d2f00', acc2: '#c27a00', hf: 'DM Serif Display' }),
  ],
  mehendi: [
    T('Henna Green', 'Traditional', ['#1f4d2e', '#3a7a3f', '#f4f0d8', '#d9b44a', '#b9d6a8'], { orn: 'paisley', frame: 'double', hf: 'Cinzel', nf: 'Parisienne' }),
    T('Mehendi Arch', 'Greenery', ['#4a6b3a', '#2f4a28', '#fbf6e6', '#e0b84a', '#cfe0b8'], { lay: 'arch', bgk: 'solid', orn: 'leaves', frame: 'none', card: '#fbf6e6', dark: '#2f4a28', acc2: '#4a6b3a', lf: '#9bbf7a', fl: '#e0b84a' }),
    T('Mehndi Night', 'Night', ['#2a0f3a', '#5a1f6a', '#fff0d6', '#ffb84d', '#e2b8f0'], { bgk: 'wash', orn: 'paisley', fl: '#b34fb0', nf: 'Dancing Script' }),
  ],
  cocktail: [
    T('Black & Gold', 'Night', ['#0b0b10', '#1d1d2b', '#f5f0e6', '#d4af37', '#b7b0a2'], { orn: 'deco', frame: 'double', hf: 'Cinzel' }),
    T('Navy Copper Split', 'Elegant', ['#0c1b33', '#1a3560', '#f7efe6', '#d98e5f', '#a9b8d4'], { lay: 'split', orn: 'deco', frame: 'none', card: '#f7efe6', dark: '#13233f', acc2: '#b8683a' }),
    T('Emerald Stars', 'Night', ['#06201c', '#0d3d35', '#f2efe4', '#c9a24a', '#9ec4ba'], { orn: 'stars', hf: 'Abril Fatface', nf: 'Sacramento' }),
    T('Neon Social', 'Playful', ['#12062b', '#3a0f6b', '#ffffff', '#39e6c4', '#c7b6ff'], { bgk: 'stripe', orn: 'confetti', frame: 'none', hf: 'Bebas Neue', nm: 'caps', bf: 'Montserrat' }),
  ],
  birthday: [
    T('Gold Confetti', 'Playful', ['#14121f', '#2b2540', '#fff7e0', '#f5c542', '#c9c2e0'], { orn: 'confetti', frame: 'none', hf: 'Abril Fatface', nf: 'Dancing Script' }),
    T('Pastel Wash', 'Modern', ['#fdf1f6', '#e9ddff', '#4a2f5a', '#d96aa7', '#7a5a8a'], { bgk: 'wash', frame: 'none', hf: 'DM Serif Display', nf: 'Pacifico', fl: '#ffb3d1', lf: '#9ad1c4' }),
    T('Retro Stripes', 'Playful', ['#ff5d73', '#ff8aa0', '#ffffff', '#ffe066', '#ffe3e8'], { bgk: 'stripe', orn: 'confetti', hf: 'Fredoka', nf: 'Pacifico' }),
    T('Big Number', 'Modern', ['#101820', '#1f2d3a', '#ffffff', '#f2b134', '#9fb3c8'], { lay: 'left', bgk: 'solid', orn: 'stars', frame: 'none', hf: 'Bebas Neue', nm: 'caps', bf: 'Montserrat' }),
  ],
  kids: [
    T('Balloon Party', 'Playful', ['#6ec6ff', '#3d7bff', '#ffffff', '#fff27a', '#e3f4ff'], { orn: 'balloons', frame: 'none', hf: 'Fredoka', nf: 'Pacifico', fl: '#ff7eb6' }),
    T('Bunting Fun', 'Playful', ['#fff4d6', '#ffe0a8', '#4a2c0a', '#ef476f', '#7a4a1a'], { bgk: 'dots', orn: 'bunting', frame: 'none', hf: 'Fredoka', nf: 'Pacifico', fl: '#06b6d4', ty: 300 }),
    T('Candy Stripes', 'Playful', ['#ff6fae', '#ff9ccb', '#ffffff', '#ffe066', '#fff0f7'], { bgk: 'stripe', orn: 'confetti', frame: 'beads', hf: 'Abril Fatface', nf: 'Dancing Script' }),
    T('Jungle Fun', 'Greenery', ['#2f7d4f', '#1f5a37', '#fff6d6', '#ffd23f', '#cfe8c9'], { lay: 'arch', bgk: 'solid', orn: 'leaves', frame: 'none', card: '#fff6d6', dark: '#1f5a37', acc2: '#2f7d4f', lf: '#4caf6e', fl: '#ff8c42', hf: 'Fredoka', nf: 'Pacifico' }),
  ],
  baby: [
    T('Soft Clouds', 'Floral', ['#e6f3ff', '#cfe6ff', '#35506b', '#6aa7d8', '#5a7a99'], { bgk: 'wash', orn: 'stars', frame: 'none', hf: 'Cormorant Garamond', nf: 'Sacramento', fl: '#b9d8f5', lf: '#9ccfc0' }),
    T('Pink Bloom', 'Floral', ['#fff1f5', '#ffd6e3', '#6a2f45', '#e0709a', '#9a5a70'], { bgk: 'wash', orn: 'bloom', frame: 'none', hf: 'Cormorant Garamond', nf: 'Allura', fl: '#f4a4c0', lf: '#9bbf9f' }),
    T('Woodland', 'Greenery', ['#e9efe2', '#d3e0c7', '#344a36', '#8a6a3a', '#5a6e56'], { lay: 'arch', bgk: 'solid', orn: 'leaves', frame: 'none', card: '#fbf8ef', dark: '#344a36', acc2: '#5a7a4a', lf: '#7fa37a', fl: '#c9a26a' }),
    T('Sunny Neutral', 'Playful', ['#fff7e0', '#ffe9a8', '#5a4300', '#e6a100', '#8a6a1d'], { bgk: 'dots', orn: 'stars', hf: 'Fredoka', nf: 'Pacifico' }),
  ],
  anniversary: [
    T('Golden Years', 'Elegant', ['#14110b', '#2a2314', '#f8edd0', '#d4af37', '#bfae85'], { orn: 'deco', frame: 'double', hf: 'Cinzel' }),
    T('Rose Romance', 'Floral', ['#5a0f2a', '#8e1b4a', '#ffeef2', '#ffb3c6', '#f2c1cf'], { orn: 'bloom', nf: 'Allura', fl: '#ff8fab', lf: '#7fa58a' }),
    T('Silver Arch', 'Elegant', ['#cfd6e0', '#aab4c4', '#1d2433', '#6b7a99', '#4a566e'], { lay: 'arch', bgk: 'solid', orn: 'stars', frame: 'none', card: '#f7f9fc', dark: '#1d2433', acc2: '#3f4e73', hf: 'Cinzel', nf: 'Parisienne' }),
  ],
  housewarming: [
    T('Griha Pravesh', 'Traditional', ['#7a1f10', '#b8401f', '#fff1d6', '#ffc233', '#ffd9a8'], { orn: 'flowers', frame: 'double', hf: 'Cinzel', nf: 'Parisienne' }),
    T('Cosy Home', 'Greenery', ['#f3ece0', '#e3d6c0', '#3b2f25', '#b5651d', '#7a6650'], { lay: 'arch', bgk: 'solid', orn: 'leaves', frame: 'none', card: '#fffaf1', dark: '#3b2f25', acc2: '#a85a1b', lf: '#8fa070', fl: '#d99a5b' }),
    T('Modern Keys', 'Modern', ['#16324f', '#244a73', '#ffffff', '#f2b134', '#a9c2dd'], { lay: 'left', bgk: 'solid', hf: 'Bebas Neue', nm: 'caps', bf: 'Josefin Sans' }),
  ],
  festival: [
    T('Diwali Glow', 'Traditional', ['#2a0a3a', '#5a1a5a', '#fff0cf', '#ffc233', '#e8b8f0'], { orn: 'mandala', frame: 'double', hf: 'Cinzel', nf: 'Parisienne' }),
    T('Eid Crescent', 'Night', ['#0b3d3a', '#116a62', '#fdf6e3', '#f2c14e', '#a8dcd2'], { orn: 'moon', frame: 'double', hf: 'Cinzel' }),
    T('Christmas Cheer', 'Playful', ['#8e1b1b', '#5a0f0f', '#fff7ee', '#f2c14e', '#f3cfc0'], { bgk: 'dots', orn: 'bunting', frame: 'none', nf: 'Dancing Script', fl: '#2e7d4f', ty: 300 }),
    T('Holi Colours', 'Playful', ['#ffffff', '#fdf2fb', '#2b1a4a', '#e0309a', '#6a4a8a'], { bgk: 'wash', orn: 'confetti', frame: 'none', hf: 'Fredoka', nf: 'Pacifico', fl: '#ffb300', lf: '#2ec4b6' }),
  ],
  gathering: [
    T('Garden Party', 'Floral', ['#f1f7ea', '#d9ebc8', '#2f4a2a', '#c0607a', '#5a7a50'], { bgk: 'wash', orn: 'bloom', frame: 'none', hf: 'Cormorant Garamond', nf: 'Allura', fl: '#e58fa8', lf: '#6f9a5a' }),
    T('Dinner Table', 'Elegant', ['#2b1d1a', '#46302a', '#fbf0e0', '#e0a96d', '#d3b9a0'], { lay: 'arch', bgk: 'solid', frame: 'none', card: '#fbf0e0', dark: '#2b1d1a', acc2: '#a8642c' }),
    T('Game Night', 'Playful', ['#2b2f77', '#1a1d4d', '#ffffff', '#39e6c4', '#b8bcf0'], { bgk: 'dots', orn: 'confetti', frame: 'none', hf: 'Bebas Neue', nm: 'caps', bf: 'Montserrat' }),
    T('Forest Gathering', 'Greenery', ['#2f5d50', '#1c3a33', '#fbf5e8', '#e9c46a', '#b9d3c8'], { orn: 'dots' }),
  ],
  graduation: [
    T('Grad Gold', 'Elegant', ['#10204a', '#1d3a7a', '#ffffff', '#f2c14e', '#b8c8f0'], { orn: 'stars', frame: 'double', hf: 'Cinzel' }),
    T('Cap & Tassel', 'Modern', ['#f4f1ec', '#e6e1d8', '#1c2b4a', '#c8941a', '#5a6a8a'], { lay: 'left', bgk: 'solid', hf: 'DM Serif Display', nm: 'caps', bf: 'Montserrat' }),
    T('Confetti Grad', 'Playful', ['#7c4dff', '#ff6fae', '#ffffff', '#ffe066', '#f0e0ff'], { orn: 'confetti', frame: 'none', hf: 'Abril Fatface', nf: 'Dancing Script' }),
  ],
}

// ---- animated templates: they move (confetti, petals, bubbles, fireworks...). `an` can combine effects with "+".
const ANIMATED = {
  wedding: [
    T('Falling Petals', 'Animated', ['#fff6f2', '#f6d6d6', '#5a2a2f', '#b76e79', '#8a5a5f'], { bgk: 'wash', orn: 'bloom', frame: 'none', hf: 'Cormorant Garamond', nf: 'Allura', fl: '#e8a0b4', lf: '#7f9f86', an: 'petals' }),
    T('Golden Shimmer', 'Animated', ['#5a0f1f', '#8e1b34', '#fff4dc', '#f2c14e', '#f0c9b8'], { frame: 'double', an: 'spin+shimmer' }),
  ],
  engagement: [T('Sparkling Rings', 'Animated', ['#14213d', '#27396b', '#fdf6e3', '#f2c14e', '#b8c4e8'], { frame: 'double', nf: 'Parisienne', an: 'twinkle+shimmer' })],
  reception: [T('Champagne Bubbles', 'Animated', ['#0f2a3d', '#17506a', '#fdf6e3', '#e6c067', '#a9c6d3'], { orn: 'deco', frame: 'double', an: 'bubbles' })],
  sangeet: [T('Dance Floor', 'Animated', ['#1a0536', '#4a1d96', '#ffffff', '#ff4fd8', '#d9b8ff'], { frame: 'single', hf: 'Bebas Neue', nm: 'caps', bf: 'Montserrat', fl: '#39e6c4', an: 'spot+notes' })],
  haldi: [T('Marigold Rain', 'Animated', ['#ffd84d', '#ffb300', '#4d2f00', '#b45309', '#7a4a00'], { orn: 'flowers', frame: 'double', fl: '#f59e0b', an: 'petals' })],
  mehendi: [T('Henna Fireflies', 'Animated', ['#1f4d2e', '#3a7a3f', '#f4f0d8', '#d9b44a', '#b9d6a8'], { orn: 'paisley', frame: 'double', hf: 'Cinzel', nf: 'Parisienne', an: 'fireflies' })],
  cocktail: [T('Sparkling Night', 'Animated', ['#0b0b10', '#1d1d2b', '#f5f0e6', '#d4af37', '#b7b0a2'], { orn: 'deco', frame: 'double', hf: 'Cinzel', an: 'bubbles+twinkle' })],
  birthday: [T('Confetti Pop', 'Animated', ['#14121f', '#2b2540', '#fff7e0', '#f5c542', '#c9c2e0'], { frame: 'none', hf: 'Abril Fatface', nf: 'Dancing Script', an: 'confetti' })],
  kids: [T('Rising Balloons', 'Animated', ['#6ec6ff', '#3d7bff', '#ffffff', '#fff27a', '#e3f4ff'], { frame: 'none', hf: 'Fredoka', nf: 'Pacifico', fl: '#ff7eb6', an: 'balloonsrise' })],
  baby: [T('Twinkle Little Star', 'Animated', ['#1b2a5a', '#35508f', '#fff7e0', '#ffe08a', '#c8d6f5'], { hf: 'Cormorant Garamond', nf: 'Sacramento', an: 'twinkle' })],
  anniversary: [T('Floating Hearts', 'Animated', ['#5a0f2a', '#8e1b4a', '#ffeef2', '#ffb3c6', '#f2c1cf'], { orn: 'bloom', nf: 'Allura', fl: '#ff8fab', lf: '#7fa58a', an: 'hearts' })],
  housewarming: [T('Warm Glow', 'Animated', ['#7a1f10', '#b8401f', '#fff1d6', '#ffc233', '#ffd9a8'], { orn: 'flowers', frame: 'double', hf: 'Cinzel', nf: 'Parisienne', an: 'fireflies' })],
  festival: [
    T('Diwali Fireworks', 'Animated', ['#1a0830', '#3d1255', '#fff0cf', '#ffc233', '#e8b8f0'], { orn: 'mandala', frame: 'double', hf: 'Cinzel', nf: 'Parisienne', fl: '#ff7ab8', an: 'fireworks+twinkle' }),
    T('Eid Night', 'Animated', ['#0b3d3a', '#116a62', '#fdf6e3', '#f2c14e', '#a8dcd2'], { orn: 'moon', frame: 'double', hf: 'Cinzel', an: 'twinkle' }),
    T('Holi Burst', 'Animated', ['#ffffff', '#fdf2fb', '#2b1a4a', '#e0309a', '#6a4a8a'], { bgk: 'wash', frame: 'none', hf: 'Fredoka', nf: 'Pacifico', fl: '#ffb300', lf: '#2ec4b6', an: 'holi' }),
  ],
  gathering: [T('Garden Fireflies', 'Animated', ['#2f5d50', '#1c3a33', '#fbf5e8', '#e9c46a', '#b9d3c8'], { orn: 'leaves', frame: 'none', lf: '#7fb08e', an: 'fireflies' })],
  graduation: [T('Confetti Cannon', 'Animated', ['#10204a', '#1d3a7a', '#ffffff', '#f2c14e', '#b8c8f0'], { orn: 'stars', frame: 'double', hf: 'Cinzel', an: 'confetti' })],
}
Object.entries(ANIMATED).forEach(([k, v]) => TPL[k].push(...v))
export const ANIM = ['none', 'confetti', 'petals', 'bubbles', 'hearts', 'twinkle', 'fireflies', 'fireworks', 'balloonsrise', 'notes', 'spot', 'shimmer', 'spin', 'holi']

export const FONTS = { hf: ['Playfair Display', 'Cinzel', 'Cormorant Garamond', 'DM Serif Display', 'Abril Fatface', 'Bebas Neue', 'Fredoka', 'Josefin Sans'], nf: ['Great Vibes', 'Allura', 'Dancing Script', 'Sacramento', 'Parisienne', 'Pacifico'], bf: ['Poppins', 'Lato', 'Montserrat', 'Josefin Sans'] }
export const ORN = ['mandala', 'paisley', 'bloom', 'leaves', 'flowers', 'notes', 'deco', 'confetti', 'balloons', 'bunting', 'stars', 'moon', 'dots', 'none']
export const LAYOUTS = ['center', 'left', 'arch', 'split']
export const BGS = ['grad', 'solid', 'sun', 'stripe', 'dots', 'wash']
export const FRAMES = ['double', 'single', 'beads', 'none']
// Suggested wording in Hindi and Telugu: [small line, heading, message]
const HI = {
  wedding: ['परिवारजनों के आशीर्वाद से', 'शुभ विवाह', 'हमारे विवाह उत्सव में आप सपरिवार सादर आमंत्रित हैं। आपकी उपस्थिति हमारे लिए आशीर्वाद होगी।'],
  engagement: ['हमारी खुशियों में शामिल हों', 'सगाई समारोह', 'हमारी सगाई के शुभ अवसर पर आप सादर आमंत्रित हैं।'],
  reception: ['दोनों परिवारों की ओर से', 'स्वागत समारोह', 'भोज, संगीत और खुशियों से भरी शाम में आपका स्वागत है।'],
  sangeet: ['जश्न की शुरुआत', 'संगीत संध्या', 'गाना, नाच और ढेर सारी मस्ती। आप सब आमंत्रित हैं!'],
  haldi: ['एक शुभ सुबह', 'हल्दी की रस्म', 'हल्दी, हँसी और आशीर्वाद के इस उत्सव में आप सादर आमंत्रित हैं। पीले रंग के कपड़े पहनकर आएँ!'],
  mehendi: ['मेहंदी की रंगत', 'मेहंदी की रस्म', 'मेहंदी, संगीत और हँसी-खुशी के इस आयोजन में आपका स्वागत है।'],
  cocktail: ['आप आमंत्रित हैं', 'कॉकटेल पार्टी', 'संगीत, मस्ती और अच्छे साथ की एक यादगार शाम।'],
  birthday: ['आइए जश्न मनाएँ', 'जन्मदिन की पार्टी', 'अच्छा खाना, अच्छे लोग और ढेर सारी खुशियाँ। ज़रूर आइएगा!'],
  kids: ['आपको आमंत्रित करते हैं', 'जन्मदिन की पार्टी', 'केक, खेल और खूब मस्ती! हमारे साथ जश्न मनाने ज़रूर आइए।'],
  baby: ['नन्हे मेहमान के स्वागत में', 'गोद भराई', 'होने वाले माता-पिता को प्यार और आशीर्वाद देने के लिए आप सादर आमंत्रित हैं।'],
  anniversary: ['प्यार का जश्न', 'वैवाहिक वर्षगाँठ', 'प्यार, हँसी और साथ के इस सुंदर सफ़र का जश्न मनाने आप सादर आमंत्रित हैं।'],
  housewarming: ['गृह प्रवेश', 'गृह प्रवेश समारोह', 'हमारे नए घर में पधारकर आशीर्वाद देने के लिए आप सादर आमंत्रित हैं।'],
  festival: ['रोशनी और खुशियों की शुभकामनाएँ', 'त्योहार का उत्सव', 'दीपों, मिठाइयों, संगीत और अपनों के साथ त्योहार मनाने आइए।'],
  gathering: ['मिलकर मनाएँ', 'मिलन समारोह', 'हमें आपका साथ पाकर बहुत खुशी होगी। आइए, मिलकर कुछ पल बिताएँ।'],
  graduation: ['दीक्षांत की खुशी', 'ग्रेजुएशन पार्टी', 'हमें गर्व है! इस बड़ी उपलब्धि का जश्न मनाने हमारे साथ आइए।'],
}
const TE = {
  wedding: ['పెద్దల ఆశీస్సులతో', 'వివాహ ఆహ్వానం', 'మా వివాహ వేడుకకు మీరు సకుటుంబ సపరివార సమేతంగా విచ్చేసి, వధూవరులను ఆశీర్వదించవలసిందిగా సాదరంగా ఆహ్వానిస్తున్నాము.'],
  engagement: ['మా ఆనందంలో పాలుపంచుకోండి', 'నిశ్చితార్థ వేడుక', 'మా నిశ్చితార్థ శుభ సందర్భంగా మిమ్మల్ని సాదరంగా ఆహ్వానిస్తున్నాము.'],
  reception: ['ఇరు కుటుంబాల తరఫున', 'వివాహ రిసెప్షన్', 'విందు, సంగీతం, సంబరాలతో సాగే సాయంత్రానికి మీకు స్వాగతం.'],
  sangeet: ['సంబరాలు మొదలు', 'సంగీత్ రాత్రి', 'పాటలు, నృత్యాలు, ఆనందాల వేడుక. మీరందరూ రండి!'],
  haldi: ['శుభకరమైన ఉదయం', 'పసుపు వేడుక', 'పసుపు, నవ్వులు, ఆశీస్సులతో నిండిన ఈ వేడుకకు సాదరంగా ఆహ్వానిస్తున్నాము. పసుపు రంగు దుస్తులు ధరించి రండి!'],
  mehendi: ['గోరింట సందడి', 'మెహందీ వేడుక', 'గోరింటాకు, సంగీతం, నవ్వులతో సాగే ఈ వేడుకకు మీకు స్వాగతం.'],
  cocktail: ['మీరు ఆహ్వానితులు', 'కాక్‌టెయిల్ పార్టీ', 'సంగీతం, ఆనందం, మంచి స్నేహితులతో గుర్తుండిపోయే సాయంత్రం.'],
  birthday: ['సంబరం చేసుకుందాం', 'పుట్టినరోజు వేడుక', 'మంచి భోజనం, మంచి మనుషులు, ఎంతో ఆనందం. తప్పక రండి!'],
  kids: ['మిమ్మల్ని ఆహ్వానిస్తున్నాము', 'పుట్టినరోజు వేడుక', 'కేక్, ఆటలు, ఎన్నో సరదాలు! మాతో కలిసి సంబరం చేసుకోవడానికి రండి.'],
  baby: ['చిన్నారి రాకకు స్వాగతం', 'సీమంతం', 'కాబోయే తల్లిదండ్రులను ప్రేమతో, ఆశీస్సులతో ముంచెత్తడానికి మీరు సాదరంగా ఆహ్వానితులు.'],
  anniversary: ['ప్రేమకు సంబరం', 'వివాహ వార్షికోత్సవం', 'ప్రేమ, నవ్వులు, అనుబంధాల ఈ అందమైన ప్రయాణాన్ని జరుపుకోవడానికి సాదరంగా ఆహ్వానిస్తున్నాము.'],
  housewarming: ['గృహప్రవేశం', 'గృహప్రవేశ వేడుక', 'మా నూతన గృహానికి విచ్చేసి మమ్మల్ని ఆశీర్వదించవలసిందిగా సాదరంగా కోరుతున్నాము.'],
  festival: ['వెలుగులు, ఆనందాలు నిండాలని', 'పండుగ వేడుక', 'దీపాలు, స్వీట్లు, సంగీతం, ఆత్మీయులతో పండుగ జరుపుకోవడానికి రండి.'],
  gathering: ['అందరం కలుద్దాం', 'కలయిక వేడుక', 'మీరు రావడం మాకెంతో ఆనందం. అందరం కలిసి కొంత సమయం గడుపుదాం.'],
  graduation: ['విజయ వేడుక', 'గ్రాడ్యుయేషన్ పార్టీ', 'మాకెంతో గర్వంగా ఉంది! ఈ గొప్ప విజయాన్ని మాతో కలిసి జరుపుకోండి.'],
}
export const LANGS = { en: 'English', hi: 'हिन्दी (Hindi)', te: 'తెలుగు (Telugu)' }
export const wording = (occ, lang) => { const w = (lang === 'hi' ? HI : lang === 'te' ? TE : null)?.[occ]; return w ? { tag: w[0], head: w[1], msg: w[2] } : { tag: OCC[occ].t.tag, head: OCC[occ].t.head, msg: OCC[occ].t.msg } }
export const PHOTO_SHAPES = ['circle', 'arch', 'frame', 'round', 'bg']
const BLANK = { date: '', time: '', venue: '', addr: '', host: '', rsvp: '', dress: '' }
export const styleOf = (occ, i) => ({ ...(TPL[occ][i] || TPL[occ][0]).s })
export const newDesign = (occ, i = 0) => ({ occasion: occ, tpl: i, lang: 'en', s: styleOf(occ, i), t: { ...OCC[occ].t, ...BLANK }, p: { url: '', shape: 'circle', zoom: 1, ox: 0, oy: 0, ov: 0.45 }, x: { env: true, cd: true, music: 'none', musicUrl: '' }, ev: [] })
export const sampleDesign = (occ, i) => { const d = newDesign(occ, i); d.t = { ...d.t, date: '2027-02-14', time: '19:00', venue: 'Grand Palace Banquet', addr: 'Banjara Hills, Hyderabad', rsvp: 'Call 98765 43210' }; return d }
