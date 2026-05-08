import '../css/style.css';
import { PasswordGenerator } from './password.js';
import { PasswordStorage } from './storage.js';
import { App } from './app.js';

// 初始化应用
App.init(PasswordGenerator, PasswordStorage);
