document.addEventListener('DOMContentLoaded', () => {
    const osBrowserData = {
        userAgent: navigator.userAgent,
        platform: navigator.platform,
        language: navigator.language
    };

    localStorage.setItem('sys_info', JSON.stringify(osBrowserData));
    localStorage.setItem('osBrowserData', navigator.userAgent);

    const footerInfo = document.getElementById('system-info');
    if (footerInfo) {
        footerInfo.textContent = `Інформація про систему (з localStorage): ${localStorage.getItem('sys_info')}`;
    }

    const variant = 9;
    const commentsContainer = document.getElementById('comments-container');

    if (commentsContainer) {
        fetch(`https://jsonplaceholder.typicode.com/posts/${variant}/comments`)
            .then(response => {
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                return response.json();
            })
            .then(comments => {
                commentsContainer.innerHTML = '';
                comments.forEach(comment => {
                    const commentItem = document.createElement('div');
                    commentItem.className = 'comment-item';

                    commentItem.innerHTML = `
                        <div class="comment-header">
                            <a href="mailto:${comment.email}">${comment.name} (${comment.email})</a>
                        </div>
                        <div class="comment-body">
                            ${comment.body}
                        </div>
                    `;
                    commentsContainer.appendChild(commentItem);
                });
            })
            .catch(error => {
                console.error('Помилка при завантаженні коментарів:', error);
                commentsContainer.innerHTML = '<p>Не вдалося завантажити коментарі від роботодавців.</p>';
            });
    }

    const modal = document.getElementById('feedback-modal');
    const closeBtn = document.querySelector('.close-btn');

    setTimeout(() => {
        if (modal) {
            modal.classList.add('show');
        }
    }, 60000);

    if (closeBtn && modal) {
        closeBtn.addEventListener('click', () => {
            modal.classList.remove('show');
        });
    }

    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            modal.classList.remove('show');
        }
    });

    const themeToggleBtn = document.getElementById('theme-toggle');

    function checkTimeAndApplyTheme() {
        const currentHour = new Date().getHours();
        const isDayTime = currentHour >= 7 && currentHour < 21;

        const savedTheme = localStorage.getItem('theme');
        let shouldBeDark = !isDayTime;

        if (savedTheme) {
            shouldBeDark = (savedTheme === 'dark');
        }

        if (shouldBeDark) {
            document.body.classList.add('dark-theme');
            document.documentElement.classList.add('dark-theme');
        } else {
            document.body.classList.remove('dark-theme');
            document.documentElement.classList.remove('dark-theme');
        }
    }

    checkTimeAndApplyTheme();

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const isCurrentlyDark = document.body.classList.contains('dark-theme');
            if (isCurrentlyDark) {
                document.body.classList.remove('dark-theme');
                document.documentElement.classList.remove('dark-theme');
                localStorage.setItem('theme', 'light');
            } else {
                document.body.classList.add('dark-theme');
                document.documentElement.classList.add('dark-theme');
                localStorage.setItem('theme', 'dark');
            }
        });
    }
});
