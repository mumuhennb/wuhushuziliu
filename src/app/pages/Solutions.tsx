import { motion } from 'motion/react';
import { Building2, ShoppingCart, Hospital, GraduationCap, Factory, Banknote } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Link } from 'react-router';

export function Solutions() {
  const solutions = [
    {
      icon: Building2,
      title: '智慧城市',
      subtitle: '构建城市治理数字底座',
      description:
        '通过物联网、大数据与AI技术，建设城市综合治理能力平台，提升公共服务效率与城市运行精细化管理水平。',
      image:
        'https://images.unsplash.com/photo-1747499967281-c0c5eec9933c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      features: ['城市事件联动管理', '环境与安防监测', '公共服务可视化', '数据协同治理'],
      benefits: ['管理效率提升 40%', '响应速度提升 35%', '治理协同能力增强'],
    },
    {
      icon: ShoppingCart,
      title: '智慧零售',
      subtitle: '线上线下融合增长',
      description:
        '围绕会员、商品、渠道和活动构建全链路数字化能力，帮助零售企业提升转化效率和复购表现。',
      image:
        'https://images.unsplash.com/flagged/photo-1579274216947-86eaa4b00475?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      features: ['用户画像与分层运营', '精准营销推荐', '库存协同管理', '全渠道数据打通'],
      benefits: ['销售转化提升 50%', '库存周转提升 30%', '会员复购提升 25%'],
    },
    {
      icon: Hospital,
      title: '智慧医疗',
      subtitle: '医疗服务流程优化',
      description:
        '聚焦患者就诊全流程体验，提升医院信息互通能力与管理效率，推动医疗服务质量稳定提升。',
      image:
        'https://images.unsplash.com/photo-1690627931320-16ac56eb2588?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      features: ['电子病历协同', '远程诊疗支持', '辅助决策分析', '健康管理服务'],
      benefits: ['就诊效率提升 50%', '流程错误率降低 25%', '患者满意度提升'],
    },
    {
      icon: GraduationCap,
      title: '智慧教育',
      subtitle: '教学与管理一体化',
      description:
        '搭建在线教学、教务管理、学情分析一体化平台，帮助学校和培训机构提升教学质量与管理效率。',
      image:
        'https://images.unsplash.com/photo-1618758992779-47151c11b39c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      features: ['在线互动课堂', '学情智能分析', '题库与测评体系', '教务流程管理'],
      benefits: ['学习效率提升 40%', '教学质量提升 35%', '管理成本降低 30%'],
    },
    {
      icon: Factory,
      title: '智能制造',
      subtitle: '工厂数字化与自动化升级',
      description:
        '以生产现场数据为核心，打通设备、工序、质量、物料全链路，推动企业实现更稳定、更高效的生产管理。',
      image:
        'https://images.unsplash.com/photo-1658552963221-49dfe3f26d80?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      features: ['生产过程监控', '设备预测性维护', '质量异常预警', '供应链协同优化'],
      benefits: ['生产效率提升 45%', '次品率降低 30%', '运营成本降低 35%'],
    },
    {
      icon: Banknote,
      title: '智慧金融',
      subtitle: '安全合规的数字化服务',
      description:
        '结合数据分析与风险模型，帮助金融与类金融企业建立更高效、更稳健的业务增长与风控体系。',
      image:
        'https://images.unsplash.com/photo-1758518726775-70e538b0d46e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      features: ['风险识别模型', '客户画像分析', '营销自动化', '反欺诈策略'],
      benefits: ['风险识别率提升 50%', '获客成本降低 40%', '业务处理效率提升 55%'],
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
            <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 mb-6">行业解决方案</h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              深耕行业场景，提供可落地的数字化能力建设。
              <br />
              帮助企业实现效率提升与业务增长。
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="space-y-32">
            {solutions.map((solution, index) => (
              <motion.div
                key={index}
                className={`flex flex-col ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                } gap-12 items-center`}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <div className="w-full lg:w-1/2">
                  <div className="relative rounded-2xl overflow-hidden shadow-2xl group">
                    <ImageWithFallback
                      src={solution.image}
                      alt={solution.title}
                      className="w-full h-80 lg:h-96 object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                    <div className="absolute bottom-8 left-8">
                      <div className="w-14 h-14 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center mb-4">
                        <solution.icon className="w-7 h-7 text-white" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="w-full lg:w-1/2">
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 rounded-full mb-6">
                    <solution.icon className="w-4 h-4 text-blue-600" />
                    <span className="text-sm font-medium text-blue-600">{solution.title}</span>
                  </div>

                  <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">{solution.subtitle}</h2>

                  <p className="text-lg text-gray-600 mb-8 leading-relaxed">{solution.description}</p>

                  <div className="mb-8">
                    <h4 className="font-semibold text-gray-900 mb-4">核心能力</h4>
                    <div className="grid grid-cols-2 gap-3">
                      {solution.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                          <span className="text-sm text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mb-8">
                    <h4 className="font-semibold text-gray-900 mb-4">项目成果</h4>
                    <div className="space-y-2">
                      {solution.benefits.map((benefit, idx) => (
                        <div key={idx} className="flex items-center gap-3">
                          <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                            <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                              <path
                                fillRule="evenodd"
                                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                clipRule="evenodd"
                              />
                            </svg>
                          </div>
                          <span className="text-sm text-gray-700">{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-xl font-semibold hover:bg-gray-800 transition-all duration-300"
                  >
                    咨询方案
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
