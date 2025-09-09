class DestinationPagination {
    constructor() {
        this.currentPage = 1;
        this.itemsPerPage = 3; // 每页显示3个目的地
        this.totalPages = 10;  // 总页数
        
        this.init();
    }

    init() {
        // 初始化分页按钮事件
        document.querySelectorAll('.page-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const page = e.target.closest('.page-btn').dataset.page;
                this.handlePageClick(page);
            });
        });

        // 初始显示第一页
        this.showPage(1);
    }

    handlePageClick(page) {
        if (page === 'prev') {
            if (this.currentPage > 1) {
                this.showPage(this.currentPage - 1);
            }
        } else if (page === 'next') {
            if (this.currentPage < this.totalPages) {
                this.showPage(this.currentPage + 1);
            }
        } else {
            this.showPage(parseInt(page));
        }
    }

    showPage(pageNum) {
        // 更新当前页码
        this.currentPage = pageNum;

        // 更新分页按钮状态
        document.querySelectorAll('.page-btn').forEach(btn => {
            if (btn.dataset.page == pageNum) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });

        // 更新前后按钮状态
        const prevBtn = document.querySelector('.page-btn.prev');
        const nextBtn = document.querySelector('.page-btn.next');
        prevBtn.classList.toggle('disabled', pageNum === 1);
        nextBtn.classList.toggle('disabled', pageNum === this.totalPages);

        // 显示当前页的内容
        document.querySelectorAll('.destination-card').forEach(card => {
            if (card.dataset.page == pageNum) {
                card.style.display = 'block';
                card.style.animation = 'none';
                card.offsetHeight; // 触发重绘
                card.style.animation = 'fadeIn 0.5s ease-out';
            } else {
                card.style.display = 'none';
            }
        });

        // 滚动到页面顶部，添加偏移量避免被固定导航遮挡
        window.scrollTo({
            top: document.querySelector('.destinations-list').offsetTop - 100,
            behavior: 'smooth'
        });
    }
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', () => {
    new DestinationPagination();
}); 