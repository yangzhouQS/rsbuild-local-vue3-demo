import {defineComponent, onMounted, ref} from 'vue';
import './style.less';
import bgImg from './img.png'
import {RebarCountRender} from "./rebar-count/rebar-count-render.ts";
export default defineComponent({
  name: 'TestV1',
  setup() {
    const containerRef = ref<HTMLDivElement>();
    let rebarCountRender: RebarCountRender | null = null;
    const base64 = ref('')
    const methods = {
      init() {
        rebarCountRender = new RebarCountRender(containerRef.value!,{
          imgUrl: bgImg,
          width: 616,
          height: 408,
        });
        // console.log(bebarCountRender);
      },
      clear() {
        rebarCountRender!.clear();
      },
      undo() {
        rebarCountRender!.undo();
      },
      redo() {
        rebarCountRender!.redo();
      },
      getPNG() {
        base64.value = rebarCountRender!.getPNG()!;

      },
      getJPG() {
        base64.value = rebarCountRender!.getJPG()!;
      }
    };
    onMounted(() => {
      methods.init();
    })


    return () => {
      return <div class={'test-v1-container'}>
        <div class={'img-container'} ref={containerRef} />
        <el-button type="primary" onClick={methods.clear}>清空</el-button>
        <el-button type="primary" onClick={methods.undo}>撤销</el-button>
        <el-button type="primary" onClick={methods.redo}>恢复</el-button>
        <el-button type="primary" onClick={methods.getPNG}>导出png</el-button>
        <el-button type="primary" onClick={methods.getJPG}>导出jpeg</el-button>
        {base64.value && <img src={base64.value} alt=""/>}
      </div>
    }
  }
})
