/**
 * 国际化模块
 */

export const i18n = {
    currentLang: 'zh',

    // 语言包
    locales: {
        zh: {
            // 标题
            title: '随机密码生成器',
            generateSection: '生成密码',
            historySection: '历史记录',

            // SEO
            seoTitle: '随机密码生成器 - 离线存储安全可靠',
            seoDescription: '免费在线随机密码生成器，支持自定义密码长度和字符类型，离线存储历史记录无需联网，数据安全本地保存。',
            seoKeywords: '密码生成器,随机密码,离线存储,本地存储,强密码生成,在线密码工具',

            // 配置
            passwordLength: '密码长度',
            uppercase: '大写字母 (A-Z)',
            lowercase: '小写字母',
            numbers: '数字 (0-9)',
            symbols: '特殊字符 (!@#$%^&*)',

            // 按钮
            generate: '生成密码',
            save: '保存',
            copy: '复制',
            saved: '已保存',
            copied: '已复制',
            import: '导入',
            download: '下载',
            clear: '清空',
            delete: '删除',

            // 占位符
            placeholder: '点击生成密码',

            // 提示信息
            pleaseGenerate: '请先生成密码',
            alreadySaved: '该密码已保存过',
            saveSuccess: '保存成功',
            saveFailed: '保存失败',
            copyFailed: '复制失败，请手动复制',
            noHistory: '暂无历史记录可下载',
            downloadSuccess: '下载成功',
            downloadFailed: '下载失败',
            importSuccess: '导入完成：新增 {imported} 条，跳过 {skipped} 条重复',
            importFailed: '导入失败',
            noValidPasswords: '文件中没有有效的密码',
            deleteSuccess: '已删除',
            deleteFailed: '删除失败',
            clearSuccess: '已清空',
            clearFailed: '清空失败',
            clearConfirm: '确定要清空所有历史记录吗？此操作不可恢复。',
            dbInitFailed: '数据库初始化失败，历史记录功能将不可用',

            // 历史记录
            emptyHistory: '暂无历史记录',
            imported: '导入',
            offlineTip: '数据离线存储于本地，安全可靠无需联网',

            // 选项描述
            optionsUppercase: '大写',
            optionsLowercase: '小写',
            optionsNumbers: '数字',
            optionsSymbols: '符号',
            optionsNone: '无',

            // 语言
            langZh: '中文',
            langEn: 'English'
        },
        en: {
            // Titles
            title: 'Password Generator',
            generateSection: 'Generate Password',
            historySection: 'History',

            // SEO
            seoTitle: 'Password Generator - Offline Storage Secure',
            seoDescription: 'Free online random password generator with customizable length and character types. Offline storage for history, no network required, data securely stored locally.',
            seoKeywords: 'password generator,random password,offline storage,local storage,strong password generator,online password tool',

            // Config
            passwordLength: 'Password Length',
            uppercase: 'Uppercase (A-Z)',
            lowercase: 'Lowercase (a-z)',
            numbers: 'Numbers (0-9)',
            symbols: 'Symbols (!@#$%^&*)',

            // Buttons
            generate: 'Generate',
            save: 'Save',
            copy: 'Copy',
            saved: 'Saved',
            copied: 'Copied',
            import: 'Import',
            download: 'Download',
            clear: 'Clear',
            delete: 'Delete',

            // Placeholder
            placeholder: 'Click to generate',

            // Messages
            pleaseGenerate: 'Please generate a password first',
            alreadySaved: 'This password has already been saved',
            saveSuccess: 'Saved successfully',
            saveFailed: 'Save failed',
            copyFailed: 'Copy failed, please copy manually',
            noHistory: 'No history to download',
            downloadSuccess: 'Download successful',
            downloadFailed: 'Download failed',
            importSuccess: 'Import complete: {imported} added, {skipped} duplicates skipped',
            importFailed: 'Import failed',
            noValidPasswords: 'No valid passwords in the file',
            deleteSuccess: 'Deleted',
            deleteFailed: 'Delete failed',
            clearSuccess: 'Cleared',
            clearFailed: 'Clear failed',
            clearConfirm: 'Are you sure you want to clear all history? This action cannot be undone.',
            dbInitFailed: 'Database initialization failed, history feature unavailable',

            // History
            emptyHistory: 'No history',
            imported: 'Imported',
            offlineTip: 'Data stored offline locally, secure and no network required',

            // Options description
            optionsUppercase: 'Upper',
            optionsLowercase: 'Lower',
            optionsNumbers: 'Numbers',
            optionsSymbols: 'Symbols',
            optionsNone: 'None',

            // Language
            langZh: '中文',
            langEn: 'English'
        }
    },

    /**
     * 获取当前语言的文本
     * @param {string} key - 文本键
     * @param {Object} params - 替换参数
     * @returns {string}
     */
    t(key, params = {}) {
        let text = this.locales[this.currentLang]?.[key] || this.locales['zh'][key] || key;

        // 替换参数
        Object.keys(params).forEach(k => {
            text = text.replace(`{${k}}`, params[k]);
        });

        return text;
    },

    /**
     * 切换语言
     * @param {string} lang - 语言代码
     */
    setLang(lang) {
        if (this.locales[lang]) {
            this.currentLang = lang;
            localStorage.setItem('lang', lang);
            return true;
        }
        return false;
    },

    /**
     * 获取存储的语言或浏览器语言
     * @returns {string}
     */
    getStoredLang() {
        const stored = localStorage.getItem('lang');
        if (stored && this.locales[stored]) {
            return stored;
        }

        // 检测浏览器语言
        const browserLang = navigator.language.toLowerCase();
        if (browserLang.startsWith('zh')) {
            return 'zh';
        }
        return 'en';
    },

    /**
     * 获取选项描述
     * @param {Object} options - 选项对象
     * @returns {string}
     */
    getOptionsDescription(options) {
        const parts = [];
        if (options.uppercase) parts.push(this.t('optionsUppercase'));
        if (options.lowercase) parts.push(this.t('optionsLowercase'));
        if (options.numbers) parts.push(this.t('optionsNumbers'));
        if (options.symbols) parts.push(this.t('optionsSymbols'));
        return parts.join(' + ') || this.t('optionsNone');
    }
};
