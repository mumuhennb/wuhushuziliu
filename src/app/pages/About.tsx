import { motion } from 'motion/react';
import { Target, Users, Award, Lightbulb, Heart, Zap } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function About() {
  const values = [
    {
      icon: Target,
      title: '专业专注',
      description: '深耕数字化领域多年，积累丰富行业经验',
    },
    {
      icon: Users,
      title: '客户至上',
      description: '以客户需求为导向，提供定制化解决方案',
    },
    {
      icon: Award,
      title: '品质保证',
      description: '严格的质量管理体系，确保项目高质量交付',
    },
    {
      icon: Lightbulb,
      title: '持续创新',
      description: '紧跟技术前沿，不断探索创新应用场景',
    },
    {
      icon: Heart,
      title: '责任担当',
      description: '承担社会责任，推动行业健康发展',
    },
    {
      icon: Zap,
      title: '高效执行',
      description: '敏捷开发流程，快速响应客户需求',
    },
  ];

  const milestones = [
    { year: '2015', event: '公司成立', description: '芜湖数字流科技有限公司正式成立' },
    { year: '2017', event: '业务扩展', description: '服务客户突破100家，业务覆盖多个行业' },
    { year: '2019', event: '技术突破', description: '自主研发大数据分析平台，获得多项专利' },
    { year: '2021', event: '荣誉认证', description: '获得国家高新技术企业认证' },
    { year: '2023', event: '规模增长', description: '服务客户超过500家，团队规模突破200人' },
    { year: '2026', event: '持续创新', description: '推出AI智能引擎，引领行业数字化转型' },
  ];

  const team = [
    {
      name: '张明',
      position: '创始人 & CEO',
      description: '15年数字化转型经验，曾就职于国内知名互联网公司',
      image: 'https://images.unsplash.com/photo-1758518726775-70e538b0d46e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHRlYW0lMjBtZWV0aW5nJTIwbW9kZXJufGVufDF8fHx8MTc3NjMyNDgxMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    },
    {
      name: '李华',
      position: 'CTO',
      description: '技术专家，主导多个大型项目架构设计',
      image: 'https://images.unsplash.com/photo-1658552963221-49dfe3f26d80?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwdGVjaG5vbG9neSUyMGJsdWUlMjBhYnN0cmFjdHxlbnwxfHx8fDE3NzYzNTgxODN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    },
    {
      name: '王芳',
      position: '产品总监',
      description: '用户体验专家，致力于打造极致产品',
      image: 'https://images.unsplash.com/flagged/photo-1579274216947-86eaa4b00475?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwY2VudGVyJTIwc2VydmVyJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NzYyNDQxMzB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    },
  ];

  const founder = {
    name: '张明',
    title: '创始人 & CEO',
    intro:
      '深耕数字化行业 15 年，长期专注于政企数字化转型与产品落地，带领团队持续打造高可用、可运营、可增长的数字化解决方案。',
    highlights: ['15+ 年行业经验', '500+ 企业服务实践', '端到端交付体系'],
    image:
      'https://images.unsplash.com/photo-1557862921-37829c790f19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
  };

  const cultureItems = [
    {
      title: '使命',
      description: '让技术真正服务业务增长，用可落地的数字化能力创造长期价值。',
    },
    {
      title: '愿景',
      description: '成为区域领先的数字化服务品牌，持续引领行业创新与实践。',
    },
    {
      title: '价值观',
      description: '客户第一、结果导向、协作共创、持续迭代。',
    },
  ];

  const partners = ['政务单位', '医疗机构', '教育集团', '零售品牌', '制造企业', '技术生态伙伴'];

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
              关于我们
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              芜湖数字流，您身边的数字化转型专家
              <br />
              用技术创造价值，以创新驱动未来
            </p>
          </motion.div>
        </div>
      </section>

      {/* Company Intro */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <motion.div
              className="w-full lg:w-1/2"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                引领数字化转型浪潮
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  芜湖数字流科技有限公司成立于2015年，是一家专注于为企业提供数字化转型解决方案的高新技术企业。我们拥有一支由行业资深专家和技术精英组成的专业团队，致力于通过先进的技术手段帮助企业实现数字化转型。
                </p>
                <p>
                  公司业务涵盖大数据分析、云计算、人工智能、物联网等多个领域，已为政府、医疗、教育、零售等行业的500多家企业提供服务，积累了丰富的行业经验和技术沉淀。
                </p>
                <p>
                  我们始终坚持"以客户为中心、以技术为驱动"的发展理念，不断创新服务模式，为客户创造更大价值。未来，我们将继续深耕数字化领域，与更多企业携手共进，共创智慧未来。
                </p>
              </div>
            </motion.div>

            <motion.div
              className="w-full lg:w-1/2"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1758518726775-70e538b0d46e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHRlYW0lMjBtZWV0aW5nJTIwbW9kZXJufGVufDF8fHx8MTc3NjMyNDgxMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Our Team"
                  className="w-full h-96 object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              核心价值观
            </h2>
            <p className="text-lg text-gray-600">
              我们坚守的原则和追求的目标
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                className="bg-white rounded-2xl p-8 border border-gray-200 hover:border-gray-300 hover:shadow-lg transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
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


      {/* Founder */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">创始人</h2>
            <p className="text-lg text-gray-600">以战略视野与长期主义，推动企业持续成长</p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-center"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="lg:col-span-2">
              <div className="relative rounded-2xl overflow-hidden shadow-xl">
                <ImageWithFallback src={founder.image} alt="创始人" className="w-full h-[360px] object-cover" />
              </div>
            </div>
            <div className="lg:col-span-3 bg-white rounded-2xl border border-gray-200 p-8">
              <h3 className="text-2xl font-bold text-gray-900">{founder.name}</h3>
              <p className="text-sm font-semibold text-blue-600 mt-1">{founder.title}</p>
              <p className="text-gray-600 leading-relaxed mt-5">{founder.intro}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {founder.highlights.map((item, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1.5 rounded-full bg-blue-50 text-blue-700 text-sm font-medium"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>


      {/* Milestones */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              发展历程
            </h2>
            <p className="text-lg text-gray-600">
              十年征程，砥砺前行
            </p>
          </motion.div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-blue-200 via-purple-200 to-pink-200 hidden lg:block" />

            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={index}
                  className={`flex flex-col lg:flex-row items-center gap-8 ${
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

                  {/* Timeline Dot */}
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


      {/* Company Culture */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">企业文化</h2>
            <p className="text-lg text-gray-600">共同信念，驱动我们走得更远</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {cultureItems.map((item, index) => (
              <motion.div
                key={index}
                className="rounded-2xl border border-gray-200 bg-white p-8 hover:shadow-lg transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>


      {/* Partners */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">合作伙伴</h2>
            <p className="text-lg text-gray-600">与各行业伙伴协同创新，构建共赢生态</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {partners.map((partner, index) => (
              <motion.div
                key={index}
                className="h-24 rounded-xl bg-white border border-gray-200 flex items-center justify-center text-sm sm:text-base font-semibold text-gray-700 hover:border-blue-300 hover:text-blue-700 transition-colors"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
              >
                {partner}
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
