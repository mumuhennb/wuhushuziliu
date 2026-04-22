import { motion } from 'motion/react';
import { CheckCircle2, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

type CaseItem = {
  id: string;
  category: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  challenges: string[];
  solutions: string[];
  results: { label: string; value: string }[];
  tags: string[];
  website?: string;
};

export function Cases() {
  const cases: CaseItem[] = [
    {
      id: 'smart-canteen',
      category: '智慧食堂',
      title: '弋矶山街道智慧食堂小程序',
      subtitle: '食堂预约与扫码核销一体化',
      description:
        '覆盖菜单发布、员工预约、现场核销和统计报表，帮助街道实现高效、有序、可追溯的用餐管理闭环。',
      image: '/smart-canteen-banner.jpg',
      challenges: ['预约入口分散，统计依赖人工', '高峰时段排队严重，核销效率低', '缺乏可视化数据看板'],
      solutions: ['统一小程序预约入口', '一人一码快速核销', '自动化报表与人员统计'],
      results: [
        { label: '预约效率提升', value: '85%' },
        { label: '核销速度提升', value: '70%' },
        { label: '统计准确率', value: '99%' },
      ],
      tags: ['小程序', '扫码核销', '统计报表', '智慧食堂'],
    },
    {
      id: 'qiuzhiwang',
      category: '学习平台',
      title: '程序员求职网',
      subtitle: 'Java 面试与算法训练平台',
      description:
        '聚焦 Java 面试题、算法训练和 AI 应用实战，帮助求职者建立可训练、可复盘、可落地的系统化学习路径。',
      image: '/qiuzhiwang-platform.png',
      challenges: ['学习资料分散，路径不清晰', '只会背题，缺乏表达框架', '训练闭环不完整'],
      solutions: ['建立专题化学习路线', '提供主答与追问表达模板', '支持训练-复盘-提升闭环'],
      results: [
        { label: '核心专题覆盖', value: '4 大模块' },
        { label: '学习门槛', value: '0 基础可学' },
        { label: '内容开放', value: '持续更新' },
      ],
      tags: ['Java面试', '算法训练', 'AI应用', '学习平台'],
      website: 'https://qiuzhiwang.vip/',
    },
    {
      id: 'smart-community',
      category: '智慧社区',
      title: '智慧社区一体化平台',
      subtitle: '基层治理场景数字化升级',
      description:
        '整合安防、物业、停车、养老等场景，实现数据联动与一屏统管，提升社区治理效率与居民服务体验。',
      image: '/zhihuishequanli.png',
      challenges: ['多系统并行，数据孤岛明显', '跨部门协同效率偏低', '居民服务体验不一致'],
      solutions: ['统一场景接入与数据汇聚', '建立联动预警与协同机制', '打造线上线下一体化服务入口'],
      results: [
        { label: '场景打通', value: '4+ 重点场景' },
        { label: '协同效率', value: '显著提升' },
        { label: '服务体验', value: '持续优化' },
      ],
      tags: ['物联网', '数据中台', '一屏统管', '社区治理'],
    },
    {
      id: 'smart-assessment',
      category: '智慧政务',
      title: '智慧考核系统',
      subtitle: '芜湖市镜湖区政府考核系统',
      description:
        '将传统考核流程数字化，支持指标量化、过程留痕、自动评分与可视化研判，提升管理执行与决策效率。',
      image: '/jinghukaohexitong.png',
      challenges: ['考核数据归集困难', '执行过程难追踪', '缺乏直观分析支撑'],
      solutions: ['全流程线上化考核管理', '自动评分与过程留痕', '多维度分析看板'],
      results: [
        { label: '执行效率', value: '显著提升' },
        { label: '评分方式', value: '自动化' },
        { label: '决策支持', value: '数据可视化' },
      ],
      tags: ['数字政务', '考核管理', '自动评分', '数据分析'],
    },
    {
      id: 'tongcheng-car-care',
      category: '汽车后市场',
      title: '同城惠养车',
      subtitle: '本地养车服务整合平台',
      description:
        '聚合本地洗车、玻璃修复与汽车用品服务商，打通到店与上门服务链路，帮助门店实现数字化经营。',
      image: '/tongchenghuichebao.png',
      challenges: ['服务资源分散，用户触达弱', '履约流程不清晰', '门店经营数据化不足'],
      solutions: ['统一服务商展示与管理', '标准化履约流程', '提供运营数据与分析能力'],
      results: [
        { label: '服务协同', value: '更高效' },
        { label: '用户体验', value: '更便捷' },
        { label: '门店经营', value: '可数字化' },
      ],
      tags: ['同城服务', '汽车后市场', '数字化经营', '到店上门'],
    },
    {
      id: 'life-circle-15min',
      category: '社区服务',
      title: '15分钟生活圈平台',
      subtitle: '张家山街道党群服务中心项目',
      description:
        '围绕居民高频需求建设便民服务网络，形成社区服务快速响应与协同办理能力，提升基层治理效率。',
      image: '/zhangjiashangjiedaoshehuishenghuo.png',
      challenges: ['服务供给碎片化', '跨部门协同难', '居民办事路径复杂'],
      solutions: ['整合党群与便民服务入口', '建立跨场景联动机制', '构建15分钟服务响应闭环'],
      results: [
        { label: '服务半径', value: '15 分钟可达' },
        { label: '协同治理', value: '更顺畅' },
        { label: '居民满意度', value: '持续提升' },
      ],
      tags: ['党群服务', '生活圈', '基层治理', '社区数字化'],
    },
    {
      id: 'mes-smart-manufacturing',
      category: '智能制造',
      title: 'MES智能制造系统',
      subtitle: '生产全流程数据化管理',
      description:
        '打通计划、排产、质检、设备、物料全流程，形成透明化、自动化、可追溯的生产管理体系。',
      image: '/meszhinengzhizao3.png',
      challenges: ['生产信息分散，过程不可追溯', '计划与执行脱节', '质量与设备数据割裂'],
      solutions: ['构建一体化生产管理体系', '关键工序实时采集与分析', '建立可追溯质量管理机制'],
      results: [
        { label: '生产效率', value: '提升' },
        { label: '质量稳定性', value: '增强' },
        { label: '追溯能力', value: '全流程' },
      ],
      tags: ['MES', '智能工厂', '生产管理', '数字化转型'],
    },
    {
      id: 'guanfeng-eps',
      category: '工业数字化',
      title: '冠锋EPS预警智能化系统',
      subtitle: '原材料与生产过程全链路监测',
      description:
        '系统覆盖入库、出库、生产与预警管理，支持移动端扫码与后台联动，保障流程规范和数据可追溯。',
      image: '/guanfenzhinenghua.png',
      challenges: ['出入库依赖人工登记，易出错', '过程监控视角不足', '多端协同效率不高'],
      solutions: ['移动端拍照入库与扫码出库', '后台全环节监测与预警', '规范化流程与数据标准'],
      results: [
        { label: '出入库效率', value: '提升' },
        { label: '数据追溯', value: '全链路' },
        { label: '流程规范化', value: '落地' },
      ],
      tags: ['EPS', '预警系统', '扫码出库', '工业管理'],
    },
  ];

  return (
    <div className="bg-white">
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-24 sm:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            className="text-center max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 mb-6">产品服务</h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              真实项目沉淀，聚焦可落地、可运营、可增长。
              <br />
              让每一项数字化建设都产生业务价值。
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="space-y-24">
            {cases.map((caseItem, index) => (
              <motion.article
                key={caseItem.id}
                id={caseItem.id}
                className="group scroll-mt-28"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 rounded-full mb-6">
                  <span className="text-sm font-medium text-blue-600">{caseItem.category}</span>
                </div>

                <div className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12`}>
                  <div className="w-full lg:w-1/2">
                    <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                      <ImageWithFallback
                        src={caseItem.image}
                        alt={caseItem.title}
                        className="w-full h-80 lg:h-[500px] object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                      <div className="absolute bottom-6 left-6 right-6 flex flex-wrap gap-2">
                        {caseItem.tags.map((tag, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-xs font-medium rounded-full"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="w-full lg:w-1/2">
                    <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">{caseItem.title}</h2>
                    <p className="text-base sm:text-lg font-medium text-blue-600 mb-4">{caseItem.subtitle}</p>
                    <p className="text-lg text-gray-600 mb-6 leading-relaxed">{caseItem.description}</p>

                    {caseItem.website && (
                      <a
                        href={caseItem.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 mb-8 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-colors"
                      >
                        访问官网
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                          <div className="w-1 h-4 bg-red-500 rounded" />
                          面临挑战
                        </h4>
                        <ul className="space-y-2">
                          {caseItem.challenges.map((challenge, idx) => (
                            <li key={idx} className="text-sm text-gray-600 flex items-start gap-2">
                              <span className="text-red-500 mt-1">•</span>
                              {challenge}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                          <div className="w-1 h-4 bg-green-500 rounded" />
                          解决方案
                        </h4>
                        <ul className="space-y-2">
                          {caseItem.solutions.map((solution, idx) => (
                            <li key={idx} className="text-sm text-gray-600 flex items-start gap-2">
                              <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                              {solution}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-6">
                      <h4 className="font-semibold text-gray-900 mb-4">项目成果</h4>
                      <div className="grid grid-cols-3 gap-6">
                        {caseItem.results.map((result, idx) => (
                          <div key={idx} className="text-center">
                            <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-1">
                              {result.value}
                            </div>
                            <div className="text-xs text-gray-600">{result.label}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-24">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">让我们一起打造下一个标杆项目</h2>
            <p className="text-lg text-gray-600 mb-8">用更短周期、更高质量，交付真正可上线、可运营、可增长的系统。</p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gray-900 text-white rounded-xl font-semibold hover:bg-gray-800 transition-all duration-300 hover:shadow-lg group"
            >
              开始项目咨询
              <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
