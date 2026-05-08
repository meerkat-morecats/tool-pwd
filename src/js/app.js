/**
 * 主应用逻辑
 */

export const App = {
    // 依赖注入
    PasswordGenerator: null,
    PasswordStorage: null,
    i18n: null,

    // DOM 元素引用
    elements: {
        lengthSlider: null,
        lengthValue: null,
        uppercase: null,
        lowercase: null,
        numbers: null,
        symbols: null,
        generateBtn: null,
        passwordResult: null,
        saveBtn: null,
        copyBtn: null,
        historyList: null,
        emptyState: null,
        downloadBtn: null,
        clearBtn: null,
        importBtn: null,
        importFile: null,
        langZh: null,
        langEn: null
    },

    // 当前生成的密码信息（用于保存）
    currentPassword: null,
    currentLength: null,
    currentOptions: null,

    // Toast 提示定时器
    toastTimer: null,

    /**
     * 初始化应用
     * @param {Object} passwordGenerator - 密码生成器模块
     * @param {Object} passwordStorage - 存储模块
     * @param {Object} i18nInstance - 国际化模块
     */
    async init(passwordGenerator, passwordStorage, i18nInstance) {
        this.PasswordGenerator = passwordGenerator;
        this.PasswordStorage = passwordStorage;
        this.i18n = i18nInstance;

        // 获取 DOM 元素引用
        this.elements.lengthSlider = document.getElementById('length-slider');
        this.elements.lengthValue = document.getElementById('length-value');
        this.elements.uppercase = document.getElementById('uppercase');
        this.elements.lowercase = document.getElementById('lowercase');
        this.elements.numbers = document.getElementById('numbers');
        this.elements.symbols = document.getElementById('symbols');
        this.elements.generateBtn = document.getElementById('generate-btn');
        this.elements.passwordResult = document.getElementById('password-result');
        this.elements.saveBtn = document.getElementById('save-btn');
        this.elements.copyBtn = document.getElementById('copy-btn');
        this.elements.historyList = document.getElementById('history-list');
        this.elements.emptyState = document.getElementById('empty-state');
        this.elements.downloadBtn = document.getElementById('download-btn');
        this.elements.clearBtn = document.getElementById('clear-btn');
        this.elements.importBtn = document.getElementById('import-btn');
        this.elements.importFile = document.getElementById('import-file');
        this.elements.langZh = document.getElementById('lang-zh');
        this.elements.langEn = document.getElementById('lang-en');

        // 初始化 IndexedDB
        try {
            await this.PasswordStorage.init();
            await this.renderHistory();
        } catch (error) {
            console.error('数据库初始化失败:', error);
            this.showToast(this.i18n.t('dbInitFailed'), 'error');
        }

        // 绑定事件
        this.bindEvents();

        // 应用初始语言
        this.updateLanguage();
    },

    /**
     * 绑定事件监听
     */
    bindEvents() {
        // 长度滑块变化
        this.elements.lengthSlider.addEventListener('input', (e) => {
            this.elements.lengthValue.textContent = e.target.value;
        });

        // 生成密码
        this.elements.generateBtn.addEventListener('click', () => {
            this.generatePassword();
        });

        // 保存密码
        this.elements.saveBtn.addEventListener('click', () => {
            this.savePassword();
        });

        // 复制密码
        this.elements.copyBtn.addEventListener('click', () => {
            this.copyPassword();
        });

        // 下载历史
        this.elements.downloadBtn.addEventListener('click', () => {
            this.downloadHistory();
        });

        // 清空历史
        this.elements.clearBtn.addEventListener('click', () => {
            this.clearHistory();
        });

        // 导入文件
        if (this.elements.importBtn) {
            this.elements.importBtn.addEventListener('click', () => {
                this.elements.importFile.click();
            });
        }

        if (this.elements.importFile) {
            this.elements.importFile.addEventListener('change', (e) => {
                this.importHistory(e.target.files[0]);
            });
        }

        // 语言切换
        this.elements.langZh.addEventListener('click', () => {
            this.switchLanguage('zh');
        });

        this.elements.langEn.addEventListener('click', () => {
            this.switchLanguage('en');
        });
    },

    /**
     * 切换语言
     * @param {string} lang - 语言代码
     */
    switchLanguage(lang) {
        if (this.i18n.setLang(lang)) {
            this.updateLanguage();
            this.renderHistory();
        }
    },

    /**
     * 更新页面语言
     */
    updateLanguage() {
        const lang = this.i18n.currentLang;

        // 更新 HTML lang 属性
        document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';

        // 更新语言按钮状态
        this.elements.langZh.classList.toggle('active', lang === 'zh');
        this.elements.langEn.classList.toggle('active', lang === 'en');

        // 更新所有带 data-i18n 属性的元素
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            el.textContent = this.i18n.t(key);
        });

        // 更新 placeholder
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            el.placeholder = this.i18n.t(key);
        });

        // 更新 SEO meta 标签
        this.updateSeoMeta();
    },

    /**
     * 更新 SEO meta 标签
     */
    updateSeoMeta() {
        // 更新 title
        document.title = this.i18n.t('seoTitle');

        // 更新 description
        const descMeta = document.querySelector('meta[name="description"]');
        if (descMeta) {
            descMeta.setAttribute('content', this.i18n.t('seoDescription'));
        }

        // 更新 keywords
        const keywordsMeta = document.querySelector('meta[name="keywords"]');
        if (keywordsMeta) {
            keywordsMeta.setAttribute('content', this.i18n.t('seoKeywords'));
        }

        // 更新 Open Graph
        const ogTitle = document.querySelector('meta[property="og:title"]');
        const ogDesc = document.querySelector('meta[property="og:description"]');
        if (ogTitle) ogTitle.setAttribute('content', this.i18n.t('seoTitle'));
        if (ogDesc) ogDesc.setAttribute('content', this.i18n.t('seoDescription'));
    },

    /**
     * 获取当前配置选项
     * @returns {Object} 配置选项
     */
    getOptions() {
        return {
            uppercase: this.elements.uppercase.checked,
            lowercase: this.elements.lowercase.checked,
            numbers: this.elements.numbers.checked,
            symbols: this.elements.symbols.checked
        };
    },

    /**
     * 显示 Toast 提示
     * @param {string} message - 提示消息
     * @param {string} type - 类型 (success, error, warning)
     */
    showToast(message, type = 'success') {
        // 移除已有的 toast
        const existingToast = document.querySelector('.toast');
        if (existingToast) {
            existingToast.remove();
        }

        // 创建新的 toast
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.textContent = message;
        document.body.appendChild(toast);

        // 显示动画
        setTimeout(() => toast.classList.add('show'), 10);

        // 自动隐藏
        clearTimeout(this.toastTimer);
        this.toastTimer = setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, 2500);
    },

    /**
     * 生成密码
     */
    generatePassword() {
        const length = parseInt(this.elements.lengthSlider.value);
        const options = this.getOptions();

        // 生成密码
        const password = this.PasswordGenerator.generate(length, options);

        // 显示结果并添加动画类
        this.elements.passwordResult.value = password;
        this.elements.passwordResult.classList.add('has-password');

        // 保存当前密码信息（不自动存入数据库）
        this.currentPassword = password;
        this.currentLength = length;
        this.currentOptions = options;
    },

    /**
     * 保存当前密码到历史记录
     */
    async savePassword() {
        if (!this.currentPassword) {
            this.showToast(this.i18n.t('pleaseGenerate'), 'warning');
            return;
        }

        try {
            // 检查是否已存在
            const exists = await this.PasswordStorage.exists(this.currentPassword);
            if (exists) {
                this.showToast(this.i18n.t('alreadySaved'), 'warning');
                return;
            }

            const record = {
                password: this.currentPassword,
                length: this.currentLength,
                options: this.currentOptions,
                optionsDescription: this.i18n.getOptionsDescription(this.currentOptions),
                createdAt: new Date().toISOString()
            };

            await this.PasswordStorage.save(record);
            await this.renderHistory();
            this.showToast(this.i18n.t('saveSuccess'), 'success');
        } catch (error) {
            console.error('保存失败:', error);
            this.showToast(this.i18n.t('saveFailed'), 'error');
        }
    },

    /**
     * 复制密码到剪贴板（同时保存到历史记录）
     */
    async copyPassword() {
        const password = this.elements.passwordResult.value;
        if (!password) {
            return;
        }

        try {
            await navigator.clipboard.writeText(password);

            // 同时保存到历史记录
            if (this.currentPassword) {
                const exists = await this.PasswordStorage.exists(this.currentPassword);
                if (!exists) {
                    const record = {
                        password: this.currentPassword,
                        length: this.currentLength,
                        options: this.currentOptions,
                        optionsDescription: this.i18n.getOptionsDescription(this.currentOptions),
                        createdAt: new Date().toISOString()
                    };
                    await this.PasswordStorage.save(record);
                    await this.renderHistory();
                }
            }

            this.showToast(this.i18n.t('copied'), 'success');
        } catch (error) {
            console.error('复制失败:', error);
            this.showToast(this.i18n.t('copyFailed'), 'error');
        }
    },

    /**
     * 复制历史记录中的密码
     * @param {string} password - 密码内容
     */
    async copyHistoryPassword(password) {
        try {
            await navigator.clipboard.writeText(password);
            this.showToast(this.i18n.t('copied'), 'success');
        } catch (error) {
            console.error('复制失败:', error);
            this.showToast(this.i18n.t('copyFailed'), 'error');
        }
    },

    /**
     * 渲染历史记录列表
     */
    async renderHistory() {
        try {
            const records = await this.PasswordStorage.getAll();

            if (records.length === 0) {
                this.elements.historyList.innerHTML = '';
                this.elements.emptyState.style.display = 'block';
                return;
            }

            this.elements.emptyState.style.display = 'none';
            this.elements.historyList.innerHTML = records.map(record => this.createHistoryItemHTML(record)).join('');

            // 绑定按钮事件
            this.elements.historyList.querySelectorAll('.delete-btn').forEach(btn => {
                btn.addEventListener('click', async (e) => {
                    const id = parseInt(e.target.dataset.id);
                    await this.deleteRecord(id);
                });
            });

            this.elements.historyList.querySelectorAll('.copy-history-btn').forEach(btn => {
                btn.addEventListener('click', async (e) => {
                    const password = e.target.dataset.password;
                    await this.copyHistoryPassword(password);
                });
            });
        } catch (error) {
            console.error('获取历史记录失败:', error);
        }
    },

    /**
     * 创建历史记录项 HTML
     * @param {Object} record - 记录对象
     * @returns {string} HTML 字符串
     */
    createHistoryItemHTML(record) {
        const date = new Date(record.createdAt);
        const formattedDate = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;

        // 如果是导入的密码，使用当前语言显示
        const optionsDesc = record.optionsDescription === '导入' || record.optionsDescription === 'Imported'
            ? this.i18n.t('imported')
            : (this.i18n.getOptionsDescription(record.options || { uppercase: true, lowercase: true, numbers: true, symbols: true }));

        return `
            <div class="history-item">
                <div class="history-info">
                    <div class="history-password">${this.escapeHTML(record.password)}</div>
                    <div class="history-meta">${record.length}${this.i18n.currentLang === 'zh' ? '位' : ' chars'} | ${optionsDesc} | ${formattedDate}</div>
                </div>
                <div class="history-item-actions">
                    <button class="btn btn-secondary btn-small copy-history-btn" data-password="${this.escapeHTML(record.password)}">${this.i18n.t('copy')}</button>
                    <button class="btn btn-danger btn-small delete-btn" data-id="${record.id}">${this.i18n.t('delete')}</button>
                </div>
            </div>
        `;
    },

    /**
     * HTML 转义
     * @param {string} text - 原始文本
     * @returns {string} 转义后的文本
     */
    escapeHTML(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    },

    /**
     * 删除单条记录
     * @param {number} id - 记录ID
     */
    async deleteRecord(id) {
        try {
            await this.PasswordStorage.delete(id);
            await this.renderHistory();
            this.showToast(this.i18n.t('deleteSuccess'), 'success');
        } catch (error) {
            console.error('删除失败:', error);
            this.showToast(this.i18n.t('deleteFailed'), 'error');
        }
    },

    /**
     * 下载历史记录为 TXT 文件
     */
    async downloadHistory() {
        try {
            const records = await this.PasswordStorage.getAll();

            if (records.length === 0) {
                this.showToast(this.i18n.t('noHistory'), 'warning');
                return;
            }

            // 每行一条密码
            const content = records.map(r => r.password).join('\n');
            const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
            const url = URL.createObjectURL(blob);

            const a = document.createElement('a');
            a.href = url;
            a.download = `passwords_${new Date().toISOString().slice(0, 10)}.txt`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);

            this.showToast(this.i18n.t('downloadSuccess'), 'success');
        } catch (error) {
            console.error('下载失败:', error);
            this.showToast(this.i18n.t('downloadFailed'), 'error');
        }
    },

    /**
     * 导入历史记录
     * @param {File} file - 文件对象
     */
    async importHistory(file) {
        if (!file) return;

        try {
            const text = await file.text();
            const passwords = text.split('\n')
                .map(p => p.trim())
                .filter(p => p.length > 0);

            if (passwords.length === 0) {
                this.showToast(this.i18n.t('noValidPasswords'), 'warning');
                return;
            }

            let imported = 0;
            let skipped = 0;

            for (const password of passwords) {
                const exists = await this.PasswordStorage.exists(password);
                if (!exists) {
                    const record = {
                        password: password,
                        length: password.length,
                        options: { uppercase: true, lowercase: true, numbers: true, symbols: true },
                        optionsDescription: this.i18n.t('imported'),
                        createdAt: new Date().toISOString()
                    };
                    await this.PasswordStorage.save(record);
                    imported++;
                } else {
                    skipped++;
                }
            }

            await this.renderHistory();
            this.showToast(this.i18n.t('importSuccess', { imported, skipped }), 'success');
        } catch (error) {
            console.error('导入失败:', error);
            this.showToast(this.i18n.t('importFailed'), 'error');
        }

        // 清空文件选择
        this.elements.importFile.value = '';
    },

    /**
     * 清空所有历史记录
     */
    async clearHistory() {
        if (!confirm(this.i18n.t('clearConfirm'))) {
            return;
        }

        try {
            await this.PasswordStorage.clearAll();
            await this.renderHistory();
            this.showToast(this.i18n.t('clearSuccess'), 'success');
        } catch (error) {
            console.error('清空失败:', error);
            this.showToast(this.i18n.t('clearFailed'), 'error');
        }
    }
};
