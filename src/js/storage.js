/**
 * IndexedDB 存储模块
 */

export const PasswordStorage = {
    dbName: 'PasswordGeneratorDB',
    storeName: 'passwords',
    db: null,

    /**
     * 初始化数据库
     * @returns {Promise<IDBDatabase>}
     */
    init() {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open(this.dbName, 1);

            request.onerror = () => {
                reject(request.error);
            };

            request.onsuccess = () => {
                this.db = request.result;
                resolve(this.db);
            };

            request.onupgradeneeded = (event) => {
                const db = event.target.result;
                // 创建对象存储，使用自增主键
                if (!db.objectStoreNames.contains(this.storeName)) {
                    const store = db.createObjectStore(this.storeName, {
                        keyPath: 'id',
                        autoIncrement: true
                    });
                    // 创建时间索引，方便按时间排序
                    store.createIndex('createdAt', 'createdAt', { unique: false });
                    // 创建密码索引，用于重复检查
                    store.createIndex('password', 'password', { unique: false });
                }
            };
        });
    },

    /**
     * 检查密码是否已存在
     * @param {string} password - 密码内容
     * @returns {Promise<boolean>}
     */
    exists(password) {
        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction([this.storeName], 'readonly');
            const store = transaction.objectStore(this.storeName);
            const index = store.index('password');
            const request = index.get(password);

            request.onsuccess = () => {
                resolve(!!request.result);
            };

            request.onerror = () => {
                reject(request.error);
            };
        });
    },

    /**
     * 保存密码记录
     * @param {Object} record - 密码记录
     * @param {string} record.password - 密码内容
     * @param {number} record.length - 密码长度
     * @param {Object} record.options - 生成选项
     * @param {string} record.createdAt - 创建时间
     * @returns {Promise<number>} 记录ID
     */
    save(record) {
        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction([this.storeName], 'readwrite');
            const store = transaction.objectStore(this.storeName);
            const request = store.add(record);

            request.onsuccess = () => {
                resolve(request.result);
            };

            request.onerror = () => {
                reject(request.error);
            };
        });
    },

    /**
     * 获取所有密码记录（按时间倒序）
     * @returns {Promise<Array>} 密码记录数组
     */
    getAll() {
        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction([this.storeName], 'readonly');
            const store = transaction.objectStore(this.storeName);
            const index = store.index('createdAt');
            const request = index.openCursor(null, 'prev'); // 倒序
            const results = [];

            request.onsuccess = (event) => {
                const cursor = event.target.result;
                if (cursor) {
                    results.push(cursor.value);
                    cursor.continue();
                } else {
                    resolve(results);
                }
            };

            request.onerror = () => {
                reject(request.error);
            };
        });
    },

    /**
     * 删除单条记录
     * @param {number} id - 记录ID
     * @returns {Promise<void>}
     */
    delete(id) {
        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction([this.storeName], 'readwrite');
            const store = transaction.objectStore(this.storeName);
            const request = store.delete(id);

            request.onsuccess = () => {
                resolve();
            };

            request.onerror = () => {
                reject(request.error);
            };
        });
    },

    /**
     * 清空所有记录
     * @returns {Promise<void>}
     */
    clearAll() {
        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction([this.storeName], 'readwrite');
            const store = transaction.objectStore(this.storeName);
            const request = store.clear();

            request.onsuccess = () => {
                resolve();
            };

            request.onerror = () => {
                reject(request.error);
            };
        });
    }
};
