import { Link } from 'react-router';
import { MapPin } from 'lucide-react';

export function PageFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#3a3a40] text-gray-300 md:pb-0 pb-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-10 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 lg:gap-12 mb-10">
          <div>
            <h4 className="font-bold text-white mb-6 tracking-wider text-sm">关于我们</h4>
            <ul className="space-y-4 text-sm">
              <li>
                <Link to="/about" className="hover:text-white transition-colors">关于我们</Link>
              </li>
              <li>
                <Link to="/solutions" className="hover:text-white transition-colors">业务领域</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-6 tracking-wider text-sm">产品服务</h4>
            <ul className="space-y-4 text-sm">
              <li>
                <Link to="/products" className="hover:text-white transition-colors">数据分析平台</Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-white transition-colors">智能决策系统</Link>
              </li>
              <li>
                <Link to="/solutions" className="hover:text-white transition-colors">行业解决方案</Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-white transition-colors">客户成功案例</Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 flex flex-col sm:flex-row gap-10 justify-between">
            <div className="flex-1">
              <h4 className="font-bold text-white mb-6 tracking-wider text-sm">联系我们</h4>
              <ul className="space-y-4 text-sm text-gray-400">
                <li className="flex items-start gap-2">
                  <span className="shrink-0 text-gray-300">微信公众号：</span>
                  <span>IT枫斗者</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="shrink-0 text-gray-300">B站：</span>
                  <a
                    href="https://space.bilibili.com/449100051?spm_id_from=333.1007.0.0"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    IT枫斗者
                  </a>
                </li>
                <li className="flex items-start gap-2">
                  <span className="shrink-0 text-gray-300">CSDN：</span>
                  <a
                    href="https://blog.csdn.net/andrew_chenwq?spm=1018.2118.3001.5148"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    IT枫斗者
                  </a>
                </li>
                <li className="flex items-start gap-2">
                  <span className="shrink-0 text-gray-300">抖音：</span>
                  <a
                    href="https://v.douyin.com/w4p8Pw63PHM/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    IT枫斗者
                  </a>
                </li>
                <li className="flex items-start gap-2">
                  <span className="shrink-0 text-gray-300">知乎：</span>
                  <a
                    href="https://www.zhihu.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    IT枫斗者
                  </a>
                </li>
                <li className="flex items-start gap-2">
                  <span className="shrink-0 text-gray-300">邮箱：</span>
                  <a href="mailto:contact@wuhuflow.com" className="hover:text-white transition-colors">
                    contact@wuhuflow.com
                  </a>
                </li>
                <li className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                  <span>安徽省芜湖市高新技术开发区创新大道188号</span>
                </li>
              </ul>
            </div>

            <div className="flex flex-col items-center justify-start gap-3">
              <div className="p-2 bg-white rounded-md">
                <img
                  src="/wechat-official-account-qr.jpg"
                  alt="微信公众号二维码"
                  className="w-24 h-24 object-contain"
                />
              </div>
              <span className="text-xs text-gray-300 text-center">微信公众号</span>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-700/50">
          <div className="flex flex-col items-center gap-3">
            <p className="text-xs text-gray-500 text-center">
              Copyright © {currentYear} 芜湖数字流科技有限公司 All rights reserved.
            </p>
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-6 text-xs text-gray-500 items-center">
              <a
                href="https://beian.miit.gov.cn/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gray-300 transition-colors"
              >
                皖ICP备2023000001号-1
              </a>
              <a
                href="https://beian.mps.gov.cn/#/query/webSearch"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gray-300 transition-colors flex items-center gap-1"
              >
                <span>🛡</span>皖公网安备34020002000001号
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
