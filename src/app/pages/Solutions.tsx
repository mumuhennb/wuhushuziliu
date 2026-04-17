import { motion } from 'motion/react';
import { Building2, ShoppingCart, Hospital, GraduationCap, Factory, Banknote } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Link } from 'react-router';

export function Solutions() {
  const solutions = [
    {
      icon: Building2,
      title: '智慧城市',
      subtitle: '构建城市大脑，实现精细化管理',
      description: '通过物联网、大数据、人工智能等技术，构建城市综合管理平台，提升城市管理效率和市民生活品质。',
      image: 'https://images.unsplash.com/photo-1747499967281-c0c5eec9933c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydCUyMGNpdHklMjBuaWdodCUyMGxpZ2h0c3xlbnwxfHx8fDE3NzYzNTgxODV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      features: ['智能交通管理', '环境监测系统', '公共安全平台', '能源智能管理'],
      benefits: ['管理效率提升40%', '能源消耗减少30%', '市民满意度提升35%'],
    },
    {
      icon: ShoppingCart,
      title: '智慧零售',
      subtitle: '线上线下融合，提升消费体验',
      description: '打造全渠道零售解决方案，通过数据分析优化运营，提升客户体验和销售转化。',
      image: 'https://images.unsplash.com/flagged/photo-1579274216947-86eaa4b00475?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwY2VudGVyJTIwc2VydmVyJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NzYyNDQxMzB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      features: ['精准用户画像', '智能营销推荐', '库存优化管理', '全渠道整合'],
      benefits: ['销售额增长50%', '库存周转率提升60%', '会员复购率提升45%'],
    },
    {
      icon: Hospital,
      title: '智慧医疗',
      subtitle: '数字化医疗服务，提高诊疗效率',
      description: '构建智慧医疗服务平台，实现医疗资源优化配置，提升医疗服务质量和效率。',
      image: 'https://images.unsplash.com/photo-1690627931320-16ac56eb2588?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbG91ZCUyMGNvbXB1dGluZyUyMG5ldHdvcmt8ZW58MXx8fHwxNzc2MjU4NDEwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      features: ['电子病历系统', '远程医疗平台', 'AI辅助诊断', '健康管理服务'],
      benefits: ['就诊效率提升50%', '误诊率降低25%', '患者满意度达95%'],
    },
    {
      icon: GraduationCap,
      title: '智慧教育',
      subtitle: '在线教育平台，个性化学习体验',
      description: '打造智能化教育平台，实现教学资源共享，提供个性化学习方案。',
      image: 'https://images.unsplash.com/photo-1618758992779-47151c11b39c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBSSUyMGFydGlmaWNpYWwlMjBpbnRlbGxpZ2VuY2V8ZW58MXx8fHwxNzc2MzEyOTE2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      features: ['在线互动课堂', '学情智能分析', '个性化题库', '教务管理系统'],
      benefits: ['学习效率提升40%', '教学质量提升35%', '管理成本降低30%'],
    },
    {
      icon: Factory,
      title: '智能制造',
      subtitle: '工业4.0，智能化生产',
      description: '通过工业物联网和智能制造技术，实现生产过程数字化、智能化。',
      image: 'https://images.unsplash.com/photo-1658552963221-49dfe3f26d80?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwdGVjaG5vbG9neSUyMGJsdWUlMjBhYnN0cmFjdHxlbnwxfHx8fDE3NzYzNTgxODN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      features: ['生产过程监控', '设备预测维护', '质量智能检测', '供应链优化'],
      benefits: ['生产效率提升45%', '次品率降低60%', '运营成本降低35%'],
    },
    {
      icon: Banknote,
      title: '智慧金融',
      subtitle: '金融科技，安全高效',
      description: '运用大数据和AI技术，提供智能化金融服务，提升风控能力。',
      image: 'https://images.unsplash.com/photo-1758518726775-70e538b0d46e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHRlYW0lMjBtZWV0aW5nJTIwbW9kZXJufGVufDF8fHx8MTc3NjMyNDgxMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      features: ['智能风控系统', '精准营销获客', '客户画像分析', '反欺诈识别'],
      benefits: ['风险识别率提升70%', '获客成本降低40%', '业务处理效率提升55%'],
    },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-24 sm:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            className="text-center max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 mb-6">
              行业解决方案
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              深耕行业多年，为不同领域提供定制化数字解决方案
              <br />
              助力企业实现数字化转型升级
            </p>
          </motion.div>
        </div>
      </section>

      {/* Solutions List */}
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
                {/* Image */}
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

                {/* Content */}
                <div className="w-full lg:w-1/2">
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 rounded-full mb-6">
                    <solution.icon className="w-4 h-4 text-blue-600" />
                    <span className="text-sm font-medium text-blue-600">{solution.title}</span>
                  </div>

                  <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                    {solution.subtitle}
                  </h2>
                  
                  <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                    {solution.description}
                  </p>

                  {/* Features */}
                  <div className="mb-8">
                    <h4 className="font-semibold text-gray-900 mb-4">核心功能</h4>
                    <div className="grid grid-cols-2 gap-3">
                      {solution.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                          <span className="text-sm text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Benefits */}
                  <div className="mb-8">
                    <h4 className="font-semibold text-gray-900 mb-4">项目成果</h4>
                    <div className="space-y-2">
                      {solution.benefits.map((benefit, idx) => (
                        <div key={idx} className="flex items-center gap-3">
                          <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                            <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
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
