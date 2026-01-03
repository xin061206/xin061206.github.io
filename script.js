        const navbar = document.getElementById('navbar');
        const knowMoreBtn = document.getElementById('knowMoreBtn');
        const backToTopBtn = document.getElementById('backToTopBtn');
        const carouselWrapper = document.getElementById('carouselWrapper');
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');

        // 2. 导航栏滚动样式变化（辅助提升视觉体验）
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                navbar.style.backgroundColor = 'rgba(229, 230, 236, 0.95)';
                navbar.style.boxShadow = '0 2px 10px rgba(246, 241, 241, 0.5)';
            } else {
                navbar.style.backgroundColor = 'rgba(71, 103, 206, 0.9)';
                navbar.style.boxShadow = 'none';
            }

            // 3. 回到顶部按钮显隐控制
            if (window.scrollY > 500) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        });

        // 4. "了解更多"按钮：平滑滚动到游戏信息区域
        knowMoreBtn.addEventListener('click', () => {
            document.getElementById('info').scrollIntoView({
                behavior: 'smooth'
            });
        });

        // 5. 回到顶部按钮：平滑返回页面顶部
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });

        // 6. 游戏截图轮播（辅助展示截图，自动+手动切换）
        let currentSlide = 0;
        const slideCount = document.querySelectorAll('.carousel-item').length;

        // 切换轮播图函数
        function goToSlide(index) {
            if (index < 0) {
                currentSlide = slideCount - 1;
            } else if (index >= slideCount) {
                currentSlide = 0;
            } else {
                currentSlide = index;
            }
            // 计算轮播偏移量
            const slideWidth = document.querySelector('.carousel-item').offsetWidth;
            carouselWrapper.style.transform = `translateX(-${currentSlide * slideWidth}px)`;
        }

        // 手动切换按钮事件
        prevBtn.addEventListener('click', () => goToSlide(currentSlide - 1));
        nextBtn.addEventListener('click', () => goToSlide(currentSlide + 1));

        // 自动轮播（3秒切换一次）
        setInterval(() => {
            goToSlide(currentSlide + 1);
        }, 3000);

        // 7. 导航链接平滑滚动（提升页面导航体验）
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                document.querySelector(targetId).scrollIntoView({
                    behavior: 'smooth'
                });
            });
        });