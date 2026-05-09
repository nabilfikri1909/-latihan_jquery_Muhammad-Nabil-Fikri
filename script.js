// ╔══════════════════════════════════════════════╗
// ║         jQuery Playground — script.js        ║
// ║  Materi: Hide/Show → Fade → Slide →          ║
// ║          Animate → Stop → Callback → Chaining║
// ╚══════════════════════════════════════════════╝

$(document).ready(function () {

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // 1. HIDE / SHOW / TOGGLE
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  // hide() — menyembunyikan elemen
  $("#btnHide").click(function () {
    $("#box-hide").hide(500);
  });

  // show() — menampilkan elemen kembali
  $("#btnShow").click(function () {
    $("#box-hide").show(500);
  });

  // toggle() — bergantian hide/show
  $("#btnToggle").click(function () {
    $("#box-hide").toggle(400);
  });


  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // 2. FADE
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  // fadeOut() — memudar hingga hilang
  $("#btnFadeOut").click(function () {
    $("#box-fade").fadeOut(800);
  });

  // fadeIn() — muncul dengan efek memudar masuk
  $("#btnFadeIn").click(function () {
    $("#box-fade").fadeIn(800);
  });

  // fadeToggle() — bergantian fadeIn/fadeOut
  $("#btnFadeToggle").click(function () {
    $("#box-fade").fadeToggle(600);
  });

  // fadeTo() — atur tingkat transparansi (opacity) tertentu
  $("#btnFadeTo").click(function () {
    $("#box-fade").fadeTo(600, 0.3);
  });


  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // 3. SLIDE
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  // slideUp() — menyembunyikan dengan geser ke atas
  $("#btnSlideUp").click(function () {
    $("#box-slide").slideUp(600);
  });

  // slideDown() — menampilkan dengan geser ke bawah
  $("#btnSlideDown").click(function () {
    $("#box-slide").slideDown(600);
  });

  // slideToggle() — bergantian slideUp/slideDown
  $("#btnSlideToggle").click(function () {
    $("#box-slide").slideToggle(500);
  });


  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // 4. ANIMATE
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  // animate() — animasi properti CSS secara kustom (geser ke kanan)
  $("#btnAnimateRight").click(function () {
    $("#box-animate").animate({ left: "160px" }, 700);
  });

  // animate() — perbesar font dan padding
  $("#btnAnimateBig").click(function () {
    $("#box-animate").animate({ fontSize: "1.4rem", padding: "20px 32px" }, 600);
  });

  // Reset posisi dan ukuran
  $("#btnAnimateReset").click(function () {
    $("#box-animate").animate({
      left: "0px",
      fontSize: "1rem",
      padding: "14px 24px"
    }, 500);
  });


  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // 5. STOP
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  // Mulai animasi loop fadeOut-fadeIn terus-menerus
  $("#btnStopStart").click(function () {
    // Animasi fadeOut lalu fadeIn berulang menggunakan fungsi rekursif
    function loopAnimate() {
      $("#box-stop")
        .fadeOut(800)
        .fadeIn(800, loopAnimate); // callback: ulangi lagi setelah selesai
    }
    loopAnimate();
  });

  // stop() — menghentikan animasi yang sedang berjalan
  // stop(clearQueue, jumpToEnd):
  //   clearQueue = true → hapus antrian animasi
  //   jumpToEnd  = true → langsung lompat ke kondisi akhir animasi
  $("#btnStopNow").click(function () {
    $("#box-stop").stop(true, true).fadeIn(200); // stop lalu pastikan terlihat
  });


  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // 6. CALLBACK
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  let callbackStep = 0; // Hitungan langkah callback

  $("#btnCallback").click(function () {
    callbackStep++;
    const step = callbackStep;

    // Catat log: animasi dimulai
    catatLog(`[${step}] ▶ hide() dimulai...`);

    // hide() dengan callback — fungsi callback dipanggil SETELAH hide selesai
    $("#box-callback").hide(600, function () {

      // Callback 1: setelah hide, catat log
      catatLog(`[${step}] ✅ hide() selesai! Memanggil show()...`);

      // show() dengan callback berikutnya (chained callback)
      $(this).show(600, function () {
        catatLog(`[${step}] 🎉 show() selesai! Semua callback terpanggil.`);
      });
    });
  });

  $("#btnCallbackReset").click(function () {
    $("#box-callback").stop(true, true).show();
    $("#callbackLog").html('<p class="log-hint">Log callback muncul di sini...</p>');
    callbackStep = 0;
  });

  // Fungsi bantu: catat log ke panel
  function catatLog(pesan) {
    const log = $("#callbackLog");
    // Hapus hint jika masih ada
    log.find(".log-hint").remove();
    // Tambah entri baru
    log.append(`<div class="log-entry">→ ${pesan}</div>`);
    // Scroll ke bawah otomatis
    log.scrollTop(log[0].scrollHeight);
  }


  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // 7. CHAINING
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // Chaining = merangkai banyak method jQuery dalam 1 baris
  // jQuery mengembalikan objek yang sama (this), sehingga bisa terus di-chain

  // Chain 1: ubah warna teks → slideUp → slideDown
  $("#btnChain1").click(function () {
    $("#chainLog").text("⛓️ Menjalankan: .css('color','#FF6B9D').slideUp(400).slideDown(400)");

    $("#box-chain")
      .css("color", "#FF6B9D")   // ubah warna teks
      .slideUp(400)               // geser ke atas
      .slideDown(400, function () {
        // Callback setelah chain selesai
        $("#chainLog").text("✅ Chain 1 selesai!");
        $(this).css("color", "");  // kembalikan warna
      });
  });

  // Chain 2: fadeOut → delay → fadeIn → ubah background
  $("#btnChain2").click(function () {
    $("#chainLog").text("⛓️ Menjalankan: .fadeOut(400).delay(200).fadeIn(500).css(...)");

    $("#box-chain")
      .fadeOut(400)               // fade keluar
      .delay(200)                 // tunggu 200ms
      .fadeIn(500)                // fade masuk
      .css("background", "#e0f2fe") // ubah background
      .delay(800)
      .queue(function (next) {    // pakai queue untuk reset
        $(this).css("background", "");
        $("#chainLog").text("✅ Chain 2 selesai!");
        next();
      });
  });

  // Reset box chaining
  $("#btnChainReset").click(function () {
    $("#box-chain")
      .stop(true, true)
      .css({ color: "", background: "" })
      .show();
    $("#chainLog").text("");
  });

}); // akhir $(document).ready()
