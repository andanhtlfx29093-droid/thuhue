document.addEventListener("DOMContentLoaded", () => {
  const surpriseButton = document.getElementById("surprise-button");
  const greetingText = document.getElementById("greeting-text");
  const countdownElement = document.getElementById("countdown");
  const starBackground = document.getElementById("star-background");
  const fireworksContainer = document.getElementById("fireworks-container"); // Lấy container pháo hoa

  // --- HIỆU ỨNG SAO RƠI (ĐÃ CÓ TRÊN NỀN MẶC ĐỊNH) ---
  function createStar() {
    const star = document.createElement("div");
    star.className = "star";
    starBackground.appendChild(star);

    const size = Math.random() * 3 + 1;
    star.style.width = `${size}px`;
    star.style.height = `${size}px`;
    star.style.backgroundColor = "var(--star-color)";
    star.style.borderRadius = "50%";
    star.style.position = "absolute";
    star.style.left = `${Math.random() * 100}vw`;
    star.style.top = `${Math.random() * -20}px`;

    const duration = Math.random() * 5 + 5;
    star.style.animation = `starFall ${duration}s linear infinite`;
  }

  for (let i = 0; i < 50; i++) {
    createStar();
  }

  // --- HIỆU ỨNG PHÁO HOA ---
  function createFirework() {
    const firework = document.createElement("div");
    firework.className = "firework";
    fireworksContainer.appendChild(firework);

    // Vị trí pháo hoa ngẫu nhiên
    const x = Math.random() * 100;
    const y = Math.random() * 80;

    firework.style.left = `${x}vw`;
    firework.style.top = `${y}vh`;

    // Tạo màu sắc ngẫu nhiên cho pháo hoa
    const randomColor = `rgb(${Math.floor(Math.random() * 255)}, ${Math.floor(
      Math.random() * 255
    )}, ${Math.floor(Math.random() * 255)})`;
    firework.style.setProperty("--secondary-color", randomColor);

    // Kích hoạt hiệu ứng sparks sau 1s
    setTimeout(() => {
      firework.querySelector("::before").style.animationPlayState = "running";
    }, 10);

    // Xóa pháo hoa sau khi nổ
    setTimeout(() => {
      firework.remove();
    }, 1500);
  }

  // Tạo 5 quả pháo hoa liên tiếp
  function triggerFireworks() {
    for (let i = 0; i < 5; i++) {
      // Tạo khoảng cách thời gian giữa các quả pháo hoa
      setTimeout(createFirework, i * 300);
    }
  }

  // --- HIỆU ỨNG TRÁI TIM (PARTICLE EFFECT) ---
  function createHeartParticle(x, y) {
    const particle = document.createElement("div");
    particle.className = "particle";
    document.body.appendChild(particle);

    particle.style.left = `${x}px`;
    particle.style.top = `${y}px`;
    particle.style.opacity = "1";

    const angle = Math.random() * Math.PI * 2;
    const velocity = Math.random() * 7 + 5;
    const destinationX = x + Math.cos(angle) * velocity * 80;
    const destinationY = y + Math.sin(angle) * velocity * 80;

    const size = Math.random() * 18 + 12;
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;

    particle.animate(
      [
        { transform: `translate(0, 0) rotate(-45deg) scale(0)`, opacity: 0.8 },
        {
          transform: `translate(${destinationX - x}px, ${
            destinationY - y
          }px) rotate(180deg) scale(1.2)`,
          opacity: 0.1,
        },
      ],
      {
        duration: 2000,
        easing: "ease-out",
      }
    );

    setTimeout(() => {
      particle.remove();
    }, 2000);
  }

  function triggerParticles() {
    const rect = surpriseButton.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    for (let i = 0; i < 80; i++) {
      createHeartParticle(centerX, centerY);
    }
  }

  // --- HÀM CHÍNH KHI BẤM NÚT ---
  function showSurpriseMessage() {
    if (surpriseButton.disabled) return;

    // 1. Kích hoạt hiệu ứng trái tim
    triggerParticles();

    // 2. Kích hoạt pháo hoa
    triggerFireworks();

    // 3. Chuyển nền sang đen tuyền + sao lấp lánh (sao đã có, chỉ cần chuyển nền)
    document.body.classList.add("dark-mode-active");

    // 4. Thay đổi thông điệp
    const specialMessage =
      "🎁 Chúc Huế 20-10 thật nhiều niềm vui và luôn xinh đẹp không cần định nghĩa. Hãy cứ làm điều mình thích, vì Huế đã là món quà tuyệt vời nhất rồi. Mãi mãi là cô gái ngọt ngào và kiên cường nhé! 🎉 ❤️";

    greetingText.innerHTML = specialMessage;
    greetingText.style.color = "var(--secondary-color)";
    greetingText.style.fontSize = "1.8em";
    greetingText.style.animation = "glimmer 3s infinite alternate";

    surpriseButton.disabled = true;
    surpriseButton.style.opacity = 0.5;
    surpriseButton.innerHTML = "Quà đã mở rồi nè! 🥳";
  }

  // --- ĐẾM NGƯỢC (GIỮ NGUYÊN) ---
  function startCountdown() {
    const targetDate = new Date("October 20, 2025 00:00:00").getTime();

    const updateCountdown = setInterval(function () {
      const now = new Date().getTime();
      const distance = targetDate - now;

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      );
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      if (distance < 0) {
        clearInterval(updateCountdown);
        countdownElement.innerHTML = "🎉 CHÚC MỪNG NGÀY ĐẶC BIỆT CỦA BẠN! 🎉";
      } else {
        countdownElement.innerHTML = `Còn: ${days} ngày ${hours} giờ ${minutes} phút ${seconds} giây`;
      }
    }, 1000);
  }

  surpriseButton.addEventListener("click", showSurpriseMessage);
  startCountdown();
});
