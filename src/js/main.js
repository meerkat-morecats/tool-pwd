import '../css/style.css';
import { i18n } from './i18n.js';
import { PasswordGenerator } from './password.js';
import { PasswordStorage } from './storage.js';
import { App } from './app.js';

// 初始化语言
i18n.currentLang = i18n.getStoredLang();

// 初始化应用
App.init(PasswordGenerator, PasswordStorage, i18n);
