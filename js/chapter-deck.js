(function () {
  const L = (items) => '<ul>' + items.map((x) => '<li>' + x + '</li>').join('') + '</ul>';
  const G = (cols, variant) =>
    '<div class="ch-grid' +
    (variant ? ' ' + variant : '') +
    '">' +
    cols.map((c) => '<div class="ch-col"><b>' + c[0] + '</b><span>' + c[1] + '</span></div>').join('') +
    '</div>';
  const N = (items, single) =>
    '<div class="ch-num-list' + (single ? ' is-single' : '') + '">' +
    items.map((x, idx) => '<div class="ch-num-item"><span class="ch-num-badge">' + String(idx + 1).padStart(2, '0') + '</span><span>' + x + '</span></div>').join('') +
    '</div>';
  const TAGS = (items) => '<div class="ch-tags">' + items.map((t) => '<span class="ch-tag">' + t + '</span>').join('') + '</div>';
  const STATS = (items) =>
    '<div class="ch-stats">' +
    items.map((s) => '<div class="ch-stat"><span class="ch-stat-val">' + s[0] + '</span><span class="ch-stat-lbl">' + s[1] + '</span></div>').join('') +
    '</div>';
  const PS = (items) =>
    '<div class="ch-ps-grid">' +
    items.map((p) => '<div class="ch-ps-item"><span class="ch-ps-problem">' + p[0] + '</span><span class="ch-ps-solution"><span class="ch-ps-arrow">&rarr;</span>' + p[1] + '</span></div>').join('') +
    '</div>';

  const TOOLS = (items) =>
    '<div class="ch-tools-grid">' +
    items
      .map(
        (t) => `
          <div class="ch-tool-slot">
            <div class="ch-tool-icon-box">
              <img src="${t[2]}" alt="Logo ${t[0]}" class="ch-tool-icon-img">
            </div>
            <div class="ch-tool-meta">
              <span class="ch-tool-name">${t[0]}</span>
              <span class="ch-tool-role">${t[1]}</span>
            </div>
          </div>
        `
      )
      .join('') +
    '</div>';

  const IMG = (label, hint, variant) => {
    const cls = variant ? ' ' + variant : '';
    return `
      <figure class="ch-media-slot${cls}">
        <svg class="ch-media-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect x="3" y="5" width="18" height="14" rx="2"></rect>
          <circle cx="8.5" cy="10" r="1.5"></circle>
          <path d="M21 15l-4.5-4.5a2 2 0 0 0-2.8 0L7 17"></path>
        </svg>
        <figcaption class="ch-media-label">${label}</figcaption>
        <span class="ch-media-hint">${hint}</span>
      </figure>
    `;
  };

  const PHOTO = (src, alt, caption, variant) => {
    const cls = variant ? ' ' + variant : '';
    return `
      <figure class="ch-media-figure${cls}">
        <div class="ch-media-frame">
          <img class="ch-media-img" src="${src}" alt="${alt}" loading="lazy" />
        </div>
        ${caption ? `<figcaption class="ch-media-caption">${caption}</figcaption>` : ''}
      </figure>
    `;
  };

  const MARQUEE = (slides, note) => {
    const renderSet = (isClone) =>
      '<div class="ch-marquee-set"' +
      (isClone ? ' aria-hidden="true"' : '') +
      '>' +
      slides
        .map(
          (s) => `
            <figure class="ch-marquee-item">
              <div class="ch-marquee-frame">
                <img src="${s[0]}" alt="${isClone ? '' : s[1]}" loading="lazy" />
              </div>
              <figcaption class="ch-marquee-cap">${s[2]}</figcaption>
            </figure>
          `
        )
        .join('') +
      '</div>';

    return `
      <div class="ch-marquee-wrap">
        <div class="ch-marquee-viewport" aria-label="Galeri tampilan 6 halaman website portofolio">
          <div class="ch-marquee-mask">
            <div class="ch-marquee-track">
              ${renderSet(false)}
              ${renderSet(true)}
            </div>
          </div>
        </div>
        ${note ? `<span class="ch-marquee-note">${note}</span>` : ''}
      </div>
    `;
  };

  const SLIDER = (slides, note) => {
    const allSlides = slides.map((s, idx) => ({ item: s, step: idx + 1, clone: false }));
    allSlides.push({ item: slides[0], step: 1, clone: true });

    return `
      <div class="ch-slider-wrap">
        <div class="ch-slider-viewport" aria-label="Dokumentasi proses pembuatan website portofolio">
          <div class="ch-slider-track">
            ${allSlides
              .map(
                ({ item, step, clone }) => `
                  <figure class="ch-slider-slide"${clone ? ' aria-hidden="true"' : ''}>
                    <img class="ch-slider-img" src="${item[0]}" alt="${clone ? '' : item[1]}" loading="lazy" />
                    <figcaption class="ch-slider-bar">
                      <span class="ch-slider-step">${step}/${slides.length}</span>
                      <span class="ch-slider-label">${item[2]}</span>
                    </figcaption>
                  </figure>
                `
              )
              .join('')}
          </div>
        </div>
        ${note ? `<span class="ch-slider-note">${note}</span>` : ''}
      </div>
    `;
  };

  const SECTIONS = {
    1: [
      {
        title: 'Latar Belakang',
        html:
          '<div class="ch-split">' +
            '<div class="ch-text">' +
              '<p class="ch-lead">Perkembangan teknologi menuntut calon tenaga ahli <span class="ch-hi">Rekayasa Perangkat Lunak</span> yang tidak hanya paham teori, tetapi juga siap terjun di lingkungan kerja nyata.</p>' +
              '<h3>Mengapa PKL Dilaksanakan</h3>' +
              L([
                'Teknologi informasi berkembang pesat sehingga dibutuhkan tenaga ahli TI yang <span class="ch-em">terdidik, terampil, dan profesional</span>.',
                'PKL pada jenjang kelas XI merupakan mata pelajaran <span class="ch-hi">wajib</span> di SMK TI Bali Global Denpasar.',
                'Melatih siswa beradaptasi, bersosialisasi, bertanggung jawab, dan menghadapi tantangan dunia kerja.'
              ]) +
              '<h3>Identitas Pelaksanaan</h3>' +
              G([
                ['Tempat PKL', 'CV Karya Pratama Perkasa, Denpasar'],
                ['Waktu', '24 Juli – 11 Desember 2026'],
                ['Bidang Usaha', 'Ritel alat teknik, perkakas, dan kebutuhan konstruksi'],
                ['Kompetensi', 'Rekayasa Perangkat Lunak (RPL)']
              ]) +
            '</div>' +
            PHOTO(
              'assets/images/smk_ti_bali_global.jpg',
              'Gedung SMK TI Bali Global Denpasar',
              'SMK TI Bali Global Denpasar — Sekolah pelaksana program PKL keahlian RPL',
              'is-compact'
            ) +
          '</div>'
      },
      {
        title: 'Tujuan PKL',
        html:
          '<div class="ch-grid">' +
            '<div class="ch-col"><h3>Tujuan Umum</h3>' +
              N([
                'Meningkatkan mutu sumber daya manusia (SDM).',
                'Beradaptasi langsung di lingkungan kerja nyata.',
                'Mensinergikan teori sekolah dengan praktik industri.',
                'Memahami alur kerja profesional di dunia usaha.'
              ], true) +
            '</div>' +
            '<div class="ch-col"><h3>Tujuan Khusus</h3>' +
              N([
                'Memenuhi syarat ketuntasan nilai kenaikan kelas.',
                'Mencari pengalaman kerja lapangan secara langsung.',
                'Memperoleh keterampilan teknis untuk masa depan.',
                'Menambah wawasan dan kesiapan memasuki dunia kerja.'
              ], true) +
            '</div>' +
          '</div>'
      },
      {
        title: 'Manfaat PKL',
        html:
          '<div class="ch-split is-reversed is-portrait-split">' +
            '<div class="ch-text">' +
              '<p class="ch-lead">Pelaksanaan PKL menghadirkan <span class="ch-hi">manfaat timbal balik</span> bagi sekolah, perusahaan mitra, dan siswa peserta.</p>' +
              G([
                ['Bagi Sekolah', 'Pembekalan siswa mengenai kondisi nyata lapangan sekaligus memperkuat keterkaitan dunia pendidikan dan dunia usaha.'],
                ['Bagi Perusahaan', 'Pertukaran wawasan teknologi, penilaian kompetensi siswa, dan dukungan tenaga kerja terampil.'],
                ['Bagi Siswa', 'Mengasah keterampilan praktis serta memperoleh pengalaman kerja langsung bersama tenaga profesional.']
              ], 'is-stack') +
            '</div>' +
            PHOTO(
              'assets/images/manfaat_pkl.jpg',
              'Foto kebersamaan siswa PKL bersama pembimbing industri',
              'Kebersamaan siswa PKL bersama pembimbing dan staf di perusahaan',
              'is-portrait'
            ) +
          '</div>'
      }
    ],
    2: [
      {
        title: 'Sejarah Perusahaan',
        html:
          '<div class="ch-split">' +
            '<div class="ch-text">' +
              '<p class="ch-lead">Perusahaan ini berawal pada <span class="ch-hi">Februari 2001</span> dari <b>UD Jaya Pratama Teknik (JPT)</b>, toko alat teknik di Sesetan, Denpasar yang menyediakan pompa, bor, gerinda, dan trafo las.</p>' +
              STATS([
                ['Feb 2001', 'Berdiri sebagai JPT'],
                ['11 Feb 2014', 'Peresmian Gedung 3 Lantai'],
                ['2023 – Kini', 'Ekspansi E-Commerce']
              ]) +
              '<h3>Jejak Perkembangan</h3>' +
              G([
                ['2008 – 2014 • Gedung Modern Market', 'Menjawab pertumbuhan pasar properti Bali dengan membangun gedung tiga lantai di <b>Jl. Raya Sesetan No. 35</b> dan resmi berdiri sebagai <span class="ch-em">CV Karya Pratama Perkasa</span> berkonsep <i>one-stop shopping</i>.'],
                ['2020 – Kini • Adaptasi & Ekspansi', 'Setelah bangkit dari masa pandemi 2020–2021, perusahaan mengembangkan penjualan berbasis <b>e-commerce</b> sejak 2023 dan menjadi pemasok hingga Bali, Lombok, serta Sumbawa.']
              ]) +
            '</div>' +
            PHOTO(
              'assets/images/gedung.jpg',
              'Gedung operasional 3 lantai CV Karya Pratama Perkasa di Denpasar',
              'Gedung operasional 3 lantai di Jl. Raya Sesetan No. 35, Denpasar'
            ) +
          '</div>'
      },
      {
        title: 'Visi & Misi',
        html:
          '<h3>Visi Perusahaan</h3>' +
          '<p class="ch-quote">“Menjadi SOLUSI kebutuhan alat-alat Teknik dan Industri No 1 di Bali.”</p>' +
          '<h3>Misi Perusahaan</h3>' +
          N([
            'Memberdayakan SDM profesional berlandaskan nilai <b>Catur Dharma</b> serta meningkatkan kesejahteraan karyawan.',
            'Memberikan pelayanan prima, cepat, dan edukasi pemakaian Power Tools di lingkungan kerja yang rapi dan nyaman.',
            'Membangun kemitraan saling menguntungkan bersama supplier dan konsumen secara berkesinambungan.',
            'Menjadi solusi lengkap kebutuhan alat teknik, perkayuan, perbengkelan, dan industri terkait.'
          ])
      },
      {
        title: 'Produk & Jasa',
        html:
          '<div class="ch-split is-reversed">' +
            '<div class="ch-text">' +
              '<h3>Merek Unggulan</h3>' +
              TAGS(['Makita', 'Bosch', 'RYU', 'Ramco', 'Wipro', 'San Ei']) +
              '<h3>Kategori Produk</h3>' +
              L([
                'Perkakas dan power tools profesional',
                'Peralatan teknik dan mesin industri',
                'Perlengkapan bengkel, otomotif, dan pertanian',
                'Perlengkapan plumbing, listrik, dan keselamatan kerja (safety)'
              ]) +
              '<h3>Layanan & Penjualan</h3>' +
              L([
                'Pengadaan proyek untuk kontraktor, vila, hotel, dan developer.',
                'Kemitraan distributor: harga khusus, termin kredit, pengiriman prioritas di Bali.',
                'Konsultasi produk, cek stok, spesifikasi, dan penjualan online via <span class="ch-em">situs e-commerce perusahaan</span>.'
              ]) +
            '</div>' +
            PHOTO(
              'assets/images/produk.jpg',
              'Etalase dan display produk alat teknik serta power tools di toko',
              'Display perkakas, power tools, dan mesin teknik di area toko perusahaan'
            ) +
          '</div>'
      }
    ],
    3: [
      {
        title: 'Rencana Kegiatan',
        html:
          '<h3>Jam Kerja Perusahaan</h3>' +
          STATS([
            ['09.00 – 18.00 WITA', 'Senin – Jumat'],
            ['09.00 – 16.00 WITA', 'Sabtu']
          ]) +
          '<div class="ch-grid">' +
            '<div class="ch-col"><h3>Rencana Pelaksanaan</h3>' +
              L([
                'Menaati seluruh tata tertib perusahaan.',
                'Mempelajari sistem kerja dan alur operasional.',
                'Membantu karyawan sesuai kebutuhan divisi.',
                'Menyelesaikan tugas yang diberikan dengan tanggung jawab.',
                'Menerapkan ilmu sekolah serta menambah pengalaman industri.'
              ]) +
            '</div>' +
            '<div class="ch-col"><h3>Target Pembelajaran Penulis</h3>' +
              L([
                'Mempelajari <span class="ch-hi">penerapan Rekayasa Perangkat Lunak (RPL)</span> secara langsung di dunia kerja.',
                'Menyusun <span class="ch-em">prompt yang baik dan terstruktur</span> untuk mendukung pekerjaan.',
                'Menguasai dasar <b>Microsoft Word & Excel</b> serta pemanfaatan berbagai <b>tools AI</b> secara efektif.'
              ]) +
            '</div>' +
          '</div>'
      },
      {
        title: 'Proyek Website Portofolio',
        html:
          '<p class="ch-lead">Sebagai proyek utama dari pembimbing PKL, penulis membangun <span class="ch-hi">Website Portofolio Pribadi</span> berbasis React & Vite yang telah online di <b>portofolio-web-sagaras.vercel.app</b>.</p>' +
          '<h3>Tools yang Digunakan</h3>' +
          TOOLS([
            ['React', 'Library UI Web', 'assets/icons/react.svg'],
            ['Vite', 'Build Tool & Dev Server', 'assets/icons/vite.svg'],
            ['Antigravity', 'AI Coding Assistant', 'assets/icons/antigravity.svg'],
            ['ChatGPT', 'Perencanaan & Prompting', 'assets/icons/chatgpt.svg'],
            ['VS Code', 'Code Editor', 'assets/icons/vscode.svg'],
            ['Git & GitHub', 'Version Control', 'assets/icons/github.svg'],
            ['Browser DevTools', 'Uji Responsif & Debug', 'assets/icons/devtools.svg'],
            ['Vercel', 'Deployment Online', 'assets/icons/vercel.svg']
          ]) +
          '<h3>Enam Bagian Utama Website</h3>' +
          G([
            ['01 • Home', 'Halaman pembuka dan ringkasan profil website.'],
            ['02 • About', 'Penjelasan singkat latar belakang penulis.'],
            ['03 • Skill', 'Daftar keahlian teknis yang dikuasai.'],
            ['04 • Project', 'Etalase proyek yang pernah dibuat.'],
            ['05 • Minigame', 'Fitur hiburan interaktif untuk pengunjung.'],
            ['06 • Contact', 'Informasi kontak dan tautan terhubung.']
          ], 'is-cols-3') +
          MARQUEE(
            [
              ['assets/images/project/home-light.png', 'Tampilan halaman Home website portofolio', '01 • Home'],
              ['assets/images/project/about-light.png', 'Tampilan halaman About website portofolio', '02 • About'],
              ['assets/images/project/skills-light.png', 'Tampilan halaman Skills website portofolio', '03 • Skill'],
              ['assets/images/project/projects-light.png', 'Tampilan halaman Projects website portofolio', '04 • Project'],
              ['assets/images/project/minigames-light.png', 'Tampilan halaman Minigame website portofolio', '05 • Minigame'],
              ['assets/images/project/contact-light.png', 'Tampilan halaman Contact website portofolio', '06 • Contact']
            ],
            'Tampilan antarmuka 6 halaman website portofolio (arahkan kursor untuk menjeda)'
          )
      },
      {
        title: 'Alur Pengerjaan Proyek',
        html:
          '<div class="ch-split is-reversed">' +
            '<div class="ch-text">' +
              N([
                '<b>Prompt</b> — Menyusun prompt perencanaan awal di ChatGPT.',
                '<b>Antigravity</b> — Membuka folder proyek, mengirim prompt, dan menjawab klarifikasi kebutuhan.',
                '<b>Setup</b> — Instalasi Node.js serta konfigurasi React dan Vite.',
                '<b>Desain</b> — Menggunakan wireframe dari Antigravity sebagai acuan tampilan.',
                '<b>Build</b> — Membangun struktur halaman dan konten secara bertahap.',
                '<b>Uji</b> — Pengujian fungsional dan responsif mobile via Browser DevTools.',
                '<b>Push</b> — Mengunggah seluruh perubahan kode ke repository GitHub.',
                '<b>Deploy</b> — Publikasi otomatis di Vercel hingga website dapat diakses online.'
              ], true) +
            '</div>' +
            SLIDER(
              [
                ['assets/images/project/desain-wireframe.png', 'Pembuatan desain wireframe website menggunakan Antigravity', 'Desain Wireframe di Antigravity'],
                ['assets/images/project/build-antigravity.png', 'Proses pembangunan website oleh Antigravity', 'Proses Build Website di Antigravity'],
                ['assets/images/project/coding.png', 'Penulisan dan penyesuaian kode React di Visual Studio Code', 'Penulisan Kode di VS Code']
              ],
              'Rangkaian proses pembuatan project (arahkan kursor untuk menjeda)'
            ) +
          '</div>' +
          '<div class="ch-links-wrap">' +
            '<h3>Tautan &amp; Repository Project</h3>' +
            '<div class="ch-links-grid">' +
              '<div class="ch-link-slot">' +
                '<div class="ch-link-icon" aria-hidden="true">' +
                  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
                    '<circle cx="12" cy="12" r="10"></circle>' +
                    '<line x1="2" y1="12" x2="22" y2="12"></line>' +
                    '<path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>' +
                  '</svg>' +
                '</div>' +
                '<div class="ch-link-meta">' +
                  '<span class="ch-link-label">Link Website Project</span>' +
                  '<a href="https://portofolio-web-sagaras.vercel.app" target="_blank" rel="noopener noreferrer" class="ch-link-url">https://portofolio-web-sagaras.vercel.app &nearr;</a>' +
                '</div>' +
              '</div>' +
              '<div class="ch-link-slot">' +
                '<div class="ch-link-icon" aria-hidden="true">' +
                  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
                    '<line x1="6" y1="3" x2="6" y2="15"></line>' +
                    '<circle cx="18" cy="6" r="3"></circle>' +
                    '<circle cx="6" cy="18" r="3"></circle>' +
                    '<path d="M18 9a9 9 0 0 1-9 9"></path>' +
                  '</svg>' +
                '</div>' +
                '<div class="ch-link-meta">' +
                  '<span class="ch-link-label">Repository GitHub</span>' +
                  '<a href="https://github.com/Mahesyana/Portofolio-web" target="_blank" rel="noopener noreferrer" class="ch-link-url">https://github.com/Mahesyana/Portofolio-web &nearr;</a>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>'
      },
      {
        title: 'Kendala & Solusi',
        html:
          PS([
            ['Tema tampilan hilang saat halaman di-reload', 'Menyimpan preferensi tema pengguna ke localStorage agar pengaturan tetap bertahan.'],
            ['Navigasi mobile & aturan CSS makin kompleks', 'Menata ulang struktur navigasi dan memperjelas aturan CSS responsif di berbagai ukuran layar.'],
            ['Pemuatan halaman terasa kurang efisien', 'Menerapkan teknik lazy loading agar aset dan komponen dimuat sesuai kebutuhan.'],
            ['Masalah routing & posisi elemen setelah deploy', 'Menyesuaikan konfigurasi routing di Vercel serta mengecek tata letak secara manual di browser.']
          ])
      }
    ],
    4: [
      {
        title: 'Kesimpulan',
        html:
          '<div class="ch-split">' +
            '<div class="ch-text">' +
              '<p class="ch-lead">Pelaksanaan PKL di <span class="ch-hi">CV Karya Pratama Perkasa</span> menjembatani teori kejuruan RPL dengan kebutuhan nyata industri modern.</p>' +
              N([
                'PKL memberikan pengalaman kerja nyata yang tidak selalu diperoleh di ruang kelas.',
                'Penulis berhasil membangun dan mempublikasikan website portofolio dengan <b>React + Vite</b> melalui alur <b>ChatGPT, Antigravity, VS Code, Git & GitHub, serta Vercel</b>.',
                'Kualitas prompt yang jelas, spesifik, dan terperinci sangat menentukan ketepatan hasil kerja AI.',
                'Dunia kerja menuntut <span class="ch-em">ketelitian, kemandirian, dan tanggung jawab</span> dalam setiap tugas.'
              ], true) +
            '</div>' +
            PHOTO(
              'assets/images/dokumentasi_pkl.jpg',
              'Foto penutupan dan dokumentasi akhir PKL bersama pembimbing dan tim perusahaan',
              'Dokumentasi akhir PKL bersama pembimbing dan tim CV Karya Pratama Perkasa'
            ) +
          '</div>'
      },
      {
        title: 'Saran',
        html:
          '<div class="ch-grid">' +
            '<div class="ch-col">' +
              '<b>Untuk Perusahaan (CV Karya Pratama Perkasa)</b>' +
              '<p>Terus mempertahankan bimbingan yang baik kepada siswa PKL generasi berikutnya serta memberikan variasi tugas yang relevan dengan bidang keahlian masing-masing.</p>' +
            '</div>' +
            '<div class="ch-col">' +
              '<b>Untuk Sekolah (SMK TI Bali Global Denpasar)</b>' +
              '<p>Memperbarui materi pembelajaran seperti teknik <i>prompting</i>, pemanfaatan tools AI, Microsoft Word dan Excel, serta Git dan GitHub agar selaras dengan kebutuhan industri saat ini.</p>' +
            '</div>' +
          '</div>'
      }
    ]
  };

  const area = document.querySelector('.dk-area');
  if (!area) return;

  const list = SECTIONS[area.dataset.deck];
  if (!list) return;

  area.innerHTML = list
    .map((sec, idx) => {
      const num = String(idx + 1).padStart(2, '0');
      return `
        <article class="ch-section">
          <header class="ch-sec-head">
            <span class="ch-sec-num">${num}</span>
            <svg class="ch-sec-clover" fill="currentColor" aria-hidden="true"><use href="#clover-icon"/></svg>
            <h2>${sec.title}</h2>
            <span class="ch-sec-line" aria-hidden="true"></span>
          </header>
          <div class="ch-body">
            ${sec.html}
          </div>
        </article>
      `;
    })
    .join('');

  if (area.dataset.deck === '3') {
    initChapter3Zoom(area);
  }

  function initChapter3Zoom(root) {
    const lightbox = document.createElement('div');
    lightbox.className = 'ch-lightbox';
    lightbox.setAttribute('role', 'dialog');
    lightbox.setAttribute('aria-modal', 'true');
    lightbox.setAttribute('aria-label', 'Pratinjau gambar diperbesar');
    lightbox.hidden = true;
    lightbox.innerHTML = `
      <div class="ch-lightbox-backdrop" data-lb-close></div>
      <div class="ch-lightbox-stage">
        <button type="button" class="ch-lightbox-close" data-lb-close aria-label="Tutup gambar">&times;</button>
        <div class="ch-lightbox-media-wrap">
          <button type="button" class="ch-lightbox-nav is-prev" data-lb-prev aria-label="Gambar sebelumnya">&lsaquo;</button>
          <div class="ch-lightbox-media">
            <img class="ch-lightbox-img" src="" alt="" />
          </div>
          <button type="button" class="ch-lightbox-nav is-next" data-lb-next aria-label="Gambar berikutnya">&rsaquo;</button>
        </div>
        <div class="ch-lightbox-footer">
          <div class="ch-lightbox-meta">
            <span class="ch-lightbox-count"></span>
            <span class="ch-lightbox-caption"></span>
          </div>
          <div class="ch-lightbox-actions">
            <button type="button" class="ch-lightbox-zoom-btn" data-lb-toggle-zoom>Perbesar 1,5&times;</button>
            <span class="ch-lightbox-hint">Klik di luar atau tekan Esc untuk tutup</span>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(lightbox);

    const mediaBox = lightbox.querySelector('.ch-lightbox-media');
    const imgEl = lightbox.querySelector('.ch-lightbox-img');
    const countEl = lightbox.querySelector('.ch-lightbox-count');
    const captionEl = lightbox.querySelector('.ch-lightbox-caption');
    const zoomBtn = lightbox.querySelector('[data-lb-toggle-zoom]');
    const prevBtn = lightbox.querySelector('[data-lb-prev]');
    const nextBtn = lightbox.querySelector('[data-lb-next]');
    const closeBtn = lightbox.querySelector('.ch-lightbox-close');

    let activeItems = [];
    let activeIndex = 0;
    let lastFocused = null;

    const setDeepZoom = (enable) => {
      mediaBox.classList.toggle('is-deep', enable);
      zoomBtn.textContent = enable ? 'Sesuaikan Layar' : 'Perbesar 1,5×';
    };

    const renderSlide = () => {
      const current = activeItems[activeIndex];
      if (!current) return;
      setDeepZoom(false);
      imgEl.src = current.src;
      imgEl.alt = current.alt;
      countEl.textContent = `${activeIndex + 1} / ${activeItems.length}`;
      captionEl.textContent = current.caption;
      const single = activeItems.length <= 1;
      prevBtn.hidden = single;
      nextBtn.hidden = single;
    };

    const openLightbox = (items, index) => {
      if (!items.length) return;
      activeItems = items;
      activeIndex = index;
      lastFocused = document.activeElement;
      renderSlide();
      lightbox.hidden = false;
      requestAnimationFrame(() => lightbox.classList.add('is-open'));
      document.body.classList.add('ch-lightbox-open');
      closeBtn.focus();
    };

    const closeLightbox = () => {
      if (lightbox.hidden) return;
      lightbox.classList.remove('is-open');
      document.body.classList.remove('ch-lightbox-open');
      setDeepZoom(false);
      setTimeout(() => {
        if (!lightbox.classList.contains('is-open')) {
          lightbox.hidden = true;
          imgEl.src = '';
        }
      }, 220);
      if (lastFocused && typeof lastFocused.focus === 'function') {
        lastFocused.focus();
      }
    };

    const step = (delta) => {
      if (activeItems.length <= 1) return;
      activeIndex = (activeIndex + delta + activeItems.length) % activeItems.length;
      renderSlide();
    };

    lightbox.addEventListener('click', (e) => {
      if (e.target.closest('[data-lb-close]')) closeLightbox();
      else if (e.target.closest('[data-lb-prev]')) step(-1);
      else if (e.target.closest('[data-lb-next]')) step(1);
      else if (e.target.closest('[data-lb-toggle-zoom]') || e.target === imgEl) {
        setDeepZoom(!mediaBox.classList.contains('is-deep'));
      }
    });

    document.addEventListener('keydown', (e) => {
      if (lightbox.hidden) return;
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') step(-1);
      else if (e.key === 'ArrowRight') step(1);
    });

    const addZoomBadge = (el) => {
      const badge = document.createElement('span');
      badge.className = 'ch-zoom-badge';
      badge.setAttribute('aria-hidden', 'true');
      badge.innerHTML =
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' +
          '<circle cx="11" cy="11" r="7"></circle>' +
          '<line x1="21" y1="21" x2="16.65" y2="16.65"></line>' +
          '<line x1="11" y1="8" x2="11" y2="14"></line>' +
          '<line x1="8" y1="11" x2="14" y2="11"></line>' +
        '</svg>' +
        '<span>Zoom</span>';
      el.appendChild(badge);
    };

    const makeZoomable = (targets, items) => {
      targets.forEach((el, idx) => {
        const mappedIndex = idx % items.length;
        el.classList.add('ch-zoomable');
        if (!el.closest('[aria-hidden="true"]')) {
          el.setAttribute('role', 'button');
          el.setAttribute('tabindex', '0');
          el.setAttribute('aria-label', `Perbesar gambar: ${items[mappedIndex].caption}`);
        }
        addZoomBadge(el);
        el.addEventListener('click', () => openLightbox(items, mappedIndex));
        el.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openLightbox(items, mappedIndex);
          }
        });
      });
    };

    const marqueeBase = Array.from(root.querySelectorAll('.ch-marquee-set:first-child .ch-marquee-item'));
    if (marqueeBase.length) {
      const marqueeItems = marqueeBase.map((fig) => {
        const img = fig.querySelector('img');
        const cap = fig.querySelector('.ch-marquee-cap');
        return {
          src: img ? img.getAttribute('src') : '',
          alt: img ? img.getAttribute('alt') || '' : '',
          caption: cap ? cap.textContent.trim() : ''
        };
      });
      makeZoomable(Array.from(root.querySelectorAll('.ch-marquee-frame')), marqueeItems);
    }

    const sliderBase = Array.from(root.querySelectorAll('.ch-slider-slide:not([aria-hidden="true"])'));
    if (sliderBase.length) {
      const sliderItems = sliderBase.map((fig) => {
        const img = fig.querySelector('.ch-slider-img');
        const label = fig.querySelector('.ch-slider-label');
        return {
          src: img ? img.getAttribute('src') : '',
          alt: img ? img.getAttribute('alt') || '' : '',
          caption: label ? label.textContent.trim() : ''
        };
      });
      makeZoomable(Array.from(root.querySelectorAll('.ch-slider-slide')), sliderItems);
    }
  }
})();
