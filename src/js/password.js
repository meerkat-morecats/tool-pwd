/**
 * 密码生成模块
 */

export const PasswordGenerator = {
    // 字符集定义
    charsets: {
        uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
        lowercase: 'abcdefghijklmnopqrstuvwxyz',
        numbers: '0123456789',
        symbols: '!@#$%^&*()_+-=[]{}|;:,.<>?'
    },

    /**
     * 生成随机密码
     * @param {number} length - 密码长度
     * @param {Object} options - 字符类型选项
     * @param {boolean} options.uppercase - 包含大写字母
     * @param {boolean} options.lowercase - 包含小写字母
     * @param {boolean} options.numbers - 包含数字
     * @param {boolean} options.symbols - 包含特殊字符
     * @returns {string} 生成的密码
     */
    generate(length, options) {
        // 构建可用字符集
        let charset = '';
        if (options.uppercase) charset += this.charsets.uppercase;
        if (options.lowercase) charset += this.charsets.lowercase;
        if (options.numbers) charset += this.charsets.numbers;
        if (options.symbols) charset += this.charsets.symbols;

        // 如果没有选择任何字符类型，默认使用小写字母
        if (charset === '') {
            charset = this.charsets.lowercase;
        }

        // 使用 crypto.getRandomValues 生成安全的随机密码
        const charsetLength = charset.length;
        const passwordArray = new Uint32Array(length);
        crypto.getRandomValues(passwordArray);

        let password = '';
        for (let i = 0; i < length; i++) {
            password += charset[passwordArray[i] % charsetLength];
        }

        return password;
    },

    /**
     * 获取选项描述文本
     * @param {Object} options - 字符类型选项
     * @returns {string} 描述文本
     */
    getOptionsDescription(options) {
        const parts = [];
        if (options.uppercase) parts.push('大写');
        if (options.lowercase) parts.push('小写');
        if (options.numbers) parts.push('数字');
        if (options.symbols) parts.push('符号');
        return parts.join(' + ') || '无';
    }
};
