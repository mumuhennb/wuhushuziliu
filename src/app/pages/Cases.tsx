import { motion } from 'motion/react';
import { CheckCircle2, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

type CaseItem = {
  category: string;
  title: string;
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
      category: '智慧食堂',
      title: '弋矶山街道智慧食堂小程序',
      description:
        '覆盖街道机关单位员工午餐预约全流程，打通菜谱发布、员工预约、二维码核销与后台统计，实现“周末统一预约、工作日高效领餐”的数字化闭环。',
      image: '/smart-canteen-banner.jpg',
      challenges: ['预约分散、人工统计低效', '现场领餐排队压力大', '缺少可追溯点餐数据'],
      solutions: ['小程序统一预约入口', '一人一码快速核销', '后台自动报表与人员管理'],
      results: [
        { label: '预约效率提升', value: '85%' },
        { label: '核销速度提升', value: '70%' },
        { label: '统计准确率', value: '99%' },
      ],
      tags: ['小程序', '二维码核销', '数据报表', '智慧食堂'],
    },
    {
      category: '求职学习平台',
      title: '求职网',
      description:
        '聚焦 Java 求职与面试实战，覆盖 Java 面试题、算法训练、AI 应用面试题与复盘方法，强调“可读、可练、可复盘、可落地”，全站内容免费开放。',
      image: '/qiuzhiwang-platform.png',
      challenges: ['资料多但分散，缺少主线', '会背题但抗不住追问', '缺乏可执行训练节奏'],
      solutions: ['按优先级整理复习路线', '提供主答+追问表达框架', 'Java/算法/AI 专题化训练'],
      results: [
        { label: '内容免费开放', value: '100%' },
        { label: '核心专题覆盖', value: '4 大模块' },
        { label: '上手门槛', value: '0 门槛' },
      ],
      tags: ['Java面试', '算法训练', 'AI应用', '全站免费'],
      website: 'https://qiuzhiwang.vip/',
    },
    {
      category: '智慧政务',
      title: '某市智慧城市综合管理平台',
      description:
        '整合交通、环境、安全等系统，构建城市治理一体化平台，实现数据驱动的精细化管理。',
      image:
        'https://images.unsplash.com/photo-1747499967281-c0c5eec9933c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200',
      challenges: ['多系统数据孤岛', '实时处理压力大', '跨部门协同复杂'],
      solutions: ['统一数据中台', '分布式计算架构', '流程协同机制'],
      results: [
        { label: '管理效率提升', value: '40%' },
        { label: '能耗降低', value: '30%' },
        { label: '公众满意度提升', value: '35%' },
      ],
      tags: ['大数据', '物联网', 'AI', '云计算'],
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
              标杆案例与项目成果展示
              <br />
              方案可落地，结果可量化
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="space-y-24">
            {cases.map((caseItem, index) => (
              <motion.article
                key={index}
                className="group"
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
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">让我们一起打造下一个标杆案例</h2>
            <p className="text-lg text-gray-600 mb-8">用更短周期、更高质量，交付真正能上线、能运营、能增长的系统。</p>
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