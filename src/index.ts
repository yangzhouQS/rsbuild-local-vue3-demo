import {createApp} from 'vue';
import App from './App.vue';
import './index.css';
import './styles'
import ElementPlus from 'element-plus'
import 'element-plus/theme-chalk/index.css'
import {router} from "./router.ts";

const app = createApp(App)
app.use(ElementPlus)
app.use(router);
app.mount('#root');
