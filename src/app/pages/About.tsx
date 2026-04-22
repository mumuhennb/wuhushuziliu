import { motion } from 'motion/react';
import { Target, Users, Award, Lightbulb, Heart, Zap } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

const values = [
  {
    icon: Target,
    title: '专业专注',
    description: '聚焦数字化建设，围绕真实业务场景交付可落地方案。',
  },
  {
    icon: Users,
    title: '客户至上',
    description: '以结果为导向，持续优化体验与交付质量。',
  },
  {
    icon: Award,
    title: '品质保障',
    description: '从需求、设计、开发到上线维护，建立完整质量闭环。',
  },
  {
    icon: Lightbulb,
    title: '持续创新',
    description: '紧跟 AI 与数据技术，把创新能力转化为业务效率。',
  },
  {
    icon: Heart,
    title: '责任担当',
    description: '长期陪伴客户成长，为区域产业数字化持续赋能。',
  },
  {
    icon: Zap,
    title: '高效执行',
    description: '敏捷协作、快速迭代，确保项目稳定推进与按期交付。',
  },
];

const milestones = [
  { year: '2020', event: '团队成立', description: '开启数字化服务与技术产品化探索。' },
  { year: '2022', event: '公司化运营', description: '建立标准化交付流程，服务多行业客户。' },
  { year: '2023', event: '政企合作落地', description: '承接区域政务与公共服务数字化项目。' },
  { year: '2024', event: '生态协同拓展', description: '与本地产业组织及院校深化合作。' },
  { year: '2026', event: '智能系统上线', description: '持续推进制造与管理场景的智能化升级。' },
];

const partners = [
  { name: '安徽工程大学', logo: '/partners/anhui-gongcheng.ico' },
  { name: '芜湖市镜湖区人民政府' },
  { name: '天门山社区卫生服务中心' },
  { name: '张家山街道' },
  { name: '弋矶山街道' },
  { name: '芜湖福耀玻璃总经销商' },
  { name: '芜巢企业联合会' },
  { name: '科大讯飞', logo: '/partners/iflytek.png' },
];

const partnersLoop = [...partners, ...partners];

export function About() {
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
            <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 mb-6">关于我们</h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              芜湖数字流网络科技有限公司，专注企业数字化与智能化升级。
              <br />
              用技术创造价值，以协同推动增长。
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">引领区域数字化实践</h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  我们提供网站建设、业务系统开发、公众号/小程序、数据可视化、智能预警等一体化解决方案，
                  支持从需求梳理、方案设计、研发交付到运营维护的全流程服务。
                </p>
                <p>
                  目前已服务政务、街道、医疗、教育、制造、零售等多个行业，帮助客户提升管理效率、优化流程与数据协同能力。
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src="/regional-digital-transformation.jpg"
                  alt="数字化转型"
                  className="w-full h-96 object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">核心价值观</h2>
            <p className="text-lg text-gray-600">坚持长期主义，稳定交付，持续创造业务价值。</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                className="bg-white rounded-2xl p-8 border border-gray-200 hover:border-gray-300 hover:shadow-lg transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center mb-6">
                  <value.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">发展里程碑</h2>
            <p className="text-lg text-gray-600">持续沉淀交付能力，拓展行业应用深度。</p>
          </motion.div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-blue-200 via-purple-200 to-pink-200 hidden lg:block" />

            <div className="space-y-4">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={milestone.year + milestone.event}
                  className={`flex flex-col lg:flex-row items-center gap-6 lg:gap-8 ${
                    index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  }`}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                >
                  <div className={`w-full lg:w-5/12 ${index % 2 === 0 ? 'lg:text-right' : ''}`}>
                    <div className="inline-block bg-white rounded-2xl p-6 shadow-lg border border-gray-200">
                      <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
                        {milestone.year}
                      </div>
                      <h4 className="text-xl font-bold text-gray-900 mb-2">{milestone.event}</h4>
                      <p className="text-gray-600">{milestone.description}</p>
                    </div>
                  </div>

                  <div className="hidden lg:flex w-2/12 justify-center">
                    <div className="w-4 h-4 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 ring-4 ring-white shadow-lg" />
                  </div>

                  <div className="w-full lg:w-5/12" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">合作伙伴</h2>
          </motion.div>

          <div className="partner-marquee-mask">
            <div className="partner-marquee-track">
              {partnersLoop.map((partner, index) => (
                <div
                  key={`${partner.name}-${index}`}
                  className="partner-marquee-card h-24 rounded-xl bg-white border border-gray-200 px-5 flex items-center justify-center gap-3 text-sm sm:text-base font-semibold text-gray-700"
                >
                  {partner.logo ? (
                    <img
                      src={partner.logo}
                      alt={partner.name}
                      className="h-8 w-8 object-contain shrink-0"
                      loading="lazy"
                    />
                  ) : null}
                  <span className="whitespace-nowrap">{partner.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
