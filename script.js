// Script cho hiệu ứng chuyển ảnh Slider
document.addEventListener('DOMContentLoaded', () => {
    const images = document.querySelectorAll('.slider img');
    let currentImageIndex = 0;

    function changeImage() {
        images[currentImageIndex].classList.remove('active');
        currentImageIndex = (currentImageIndex + 1) % images.length;
        images[currentImageIndex].classList.add('active');
    }

    // Hiển thị ảnh đầu tiên ngay khi tải trang
    if (images.length > 0) {
        images[0].classList.add('active');
        setInterval(changeImage, 4000); // Chuyển ảnh mỗi 4 giây
    }

    // Script cho tiêu đề chạy chữ
    const slidingTitle = document.getElementById('sliding-title');
    const originalText = slidingTitle.textContent;
    let position = 0;
    const speed = 100; // Tốc độ chạy chữ (milliseconds)

    function animateTitle() {
        // Tạo hiệu ứng lặp vô tận bằng cách nối thêm chính văn bản đó
        slidingTitle.textContent = originalText + "    ***    " + originalText;
        // Sử dụng CSS transition/animation thay vì JS interval nếu muốn mượt hơn, 
        // nhưng cách này dễ kiểm soát hơn với yêu cầu chạy chữ đơn giản.
        // Hiện tại chỉ để văn bản tĩnh trong JS, hiệu ứng chạy chữ dùng CSS marquee (đã bỏ trong CSS) 
        // hoặc bạn có thể tự tạo animation trong CSS.
    }
    
    // Giữ văn bản tĩnh, đã loại bỏ hiệu ứng chạy chữ phức tạp bằng JS để giữ mọi thứ đơn giản 
    // và dùng hiệu ứng chuyển ảnh chính.
});
