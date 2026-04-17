import { motion } from 'motion/react';
import { Link } from 'react-router';
import { ArrowRight, ChevronRight, Briefcase, Cpu, Database, Network } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

const SectionHeader = ({ title, subtitle }: { title: string; subtitle: string }) => (
  <div className="flex items-end gap-3 mb-8 sm:mb-12 pl-2">
    <div className="relative flex items-center justify-center w-8 h-8 rounded-full border-4 border-blue-600">
      <div className="absolute w-2 h-2 bg-blue-400 rounded-full bottom-0 right-0 translate-x-1 translate-y-1 ring-2 ring-white" />
    </div>
    <div className="flex flex-col">
      <h2 className="text-xl sm:text-2xl font-bold text-gray-900 leading-none mb-1 tracking-tight">{title}</h2>
      <span className="text-[10px] sm:text-xs text-gray-400 font-medium tracking-widest uppercase">{subtitle}</span>
    </div>
  </div>
);

export function Home() {
  const businessAreas = [
    {
      title: '编程教育',
      subtitle: 'Programming Education',
      desc: '围绕开发者成长路径提供课程、实训和学习工具，帮助个人与团队提升工程能力。',
      image:
        'https://images.unsplash.com/photo-1555949963-aa79dcee981c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      icon: Briefcase,
      color: 'bg-sky-600',
      link: '/solutions',
    },
    {
      title: '创新产品',
      subtitle: 'Innovative Product',
      desc: '聚焦企业痛点打造轻量高效的数字产品，提升业务效率与协同体验。',
      image:
        'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      icon: Cpu,
      color: 'bg-indigo-600',
      link: '/solutions',
    },
    {
      title: 'AI 科技内容',
      subtitle: 'AI & Tech Content',
      desc: '结合技术趋势与行业实践输出优质内容，持续扩大品牌影响力与技术传播。',
      image:
        'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      icon: Database,
      color: 'bg-blue-600',
      link: '/solutions',
    },
    {
      title: '数字化咨询',
      subtitle: 'Digital Consulting',
      desc: '新增业务领域：为企业提供数字化战略评估、方案设计与落地咨询服务。',
      image:
        'https://images.unsplash.com/photo-1552664730-d307ca884978?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      icon: Network,
      color: 'bg-teal-600',
      link: '/solutions',
    },
  ];
  const products = [
    {
      title: '弋矶山街道智慧食堂小程序',
      subtitle: '食堂预约与扫码核销',
      desc: '覆盖周菜单发布、员工预约、领餐核销与统计报表，形成高效可追溯的智慧食堂管理闭环。',
      image:
        '/smart-canteen-banner.jpg',
      icon: Database,
      color: 'bg-blue-600',
      link: '/products',
    },
    {
      title: '求职网',
      subtitle: 'Java 面试与算法训练平台',
      desc: '聚焦 Java 面试题、算法训练和 AI 应用面试实战，形成可读、可练、可复盘的免费学习闭环。',
      image:
        '/qiuzhiwang-platform.png',
      icon: Briefcase,
      color: 'bg-cyan-600',
      link: '/products',
    },
    {
      title: 'AI 决策引擎',
      subtitle: '智能预测与辅助决策',
      desc: '集成主流算法模型，为风控、营销、预测等核心场景提供稳定支撑。',
      image:
        'https://images.unsplash.com/photo-1660165458059-57cfb6cc87e5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      icon: Cpu,
      color: 'bg-indigo-600',
      link: '/products',
    },
    {
      title: '云原生架构服务',
      subtitle: '高可用、可扩展、易运维',
      desc: '基于容器化与微服务架构，构建稳定可靠的企业级云端应用底座。',
      image:
        'https://images.unsplash.com/photo-1686771416317-b964cc4e0002?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      icon: Network,
      color: 'bg-teal-600',
      link: '/products',
    },
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      <section className="relative w-full h-[60vh] sm:h-[80vh] min-h-[400px] overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1760075999984-bbdea1f86b8d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
            alt="Futuristic Tech City"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gray-900/60 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-transparent to-gray-900/40" />
        </div>

        <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-3xl sm:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6 tracking-tight leading-tight"
          >
            用数据驱动每一次关键决策
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-sm sm:text-xl text-gray-300 mb-8 sm:mb-10 font-light tracking-wide uppercase"
          >
            More Data, More Efficiency
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Link
              to="/about"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-blue-600 text-white rounded-full font-medium text-sm sm:text-base hover:bg-blue-700 transition-all duration-300 shadow-lg shadow-blue-600/30 hover:shadow-xl hover:shadow-blue-600/40"
            >
              了解我们
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-white px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <SectionHeader title="关于我们" subtitle="ABOUT US" />

          <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 items-center">
            <motion.div
              className="w-full lg:w-1/2"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6">芜湖数字流：引领区域数字化转型</h3>
              <div className="space-y-4 text-sm sm:text-base text-gray-600 leading-relaxed">
                <p>
                  芜湖数字流网络科技有限公司是一家专注于企业数字化转型服务的创新型科技企业。
                  我们立足安徽，服务全国，致力于通过人工智能、大数据分析与云计算技术，为政企客户提供全方位解决方案。
                </p>
                <p>
                  公司坚持“数据驱动业务增长”的核心理念，依托专业团队与行业经验，持续打造具备竞争力的数字化产品和服务。
                </p>
              </div>
              <div className="mt-8">
                <Link to="/about" className="inline-flex items-center text-blue-600 font-medium hover:text-blue-700 transition-colors">
                  查看更多详情 <ChevronRight className="w-4 h-4 ml-1" />
                </Link>
              </div>
            </motion.div>

            <motion.div
              className="w-full lg:w-1/2"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl group h-64 sm:h-[400px]">
                <ImageWithFallback
                  src="/regional-digital-transformation.jpg"
                  alt="Office Building"
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-blue-900/10 mix-blend-multiply" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-gray-50 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeader title="业务领域" subtitle="BUSINESS" />

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
            {businessAreas.map((area, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group flex flex-col bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100"
              >
                <div className="relative h-44 sm:h-52 overflow-hidden">
                  <ImageWithFallback
                    src={area.image}
                    alt={area.title}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className={`absolute inset-0 mix-blend-multiply opacity-60 ${area.color}`} />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <area.icon className="w-14 h-14 text-white/90 drop-shadow-lg" strokeWidth={1.5} />
                  </div>
                </div>

                <div className="flex-1 p-6 flex flex-col">
                  <div className="mb-2">
                    <h4 className="text-lg font-bold text-gray-900 mb-1">{area.title}</h4>
                    <span className="text-sm font-medium text-blue-600">{area.subtitle}</span>
                  </div>
                  <p className="text-gray-500 text-sm leading-relaxed mb-5 flex-1">{area.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-white px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeader title="产品服务" subtitle="OUR PRODUCTS" />

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 sm:gap-8">
            {products.map((product, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="group flex flex-col bg-gray-50 rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300"
              >
                <div className="relative h-48 sm:h-52 overflow-hidden">
                  <ImageWithFallback
                    src={product.image}
                    alt={product.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className={`absolute inset-0 mix-blend-multiply opacity-55 ${product.color}`} />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <product.icon className="w-14 h-14 text-white/90 drop-shadow-lg" strokeWidth={1.6} />
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h4 className="text-lg font-bold text-gray-900 mb-2">{product.title}</h4>
                  <span className="text-sm font-medium text-blue-600 mb-3">{product.subtitle}</span>
                  <p className="text-gray-500 text-sm leading-relaxed mb-5 flex-1">{product.desc}</p>
                  <div className="mt-auto">
                    <Link to={product.link} className="inline-flex items-center text-blue-600 font-medium hover:text-blue-700 transition-colors">
                      查看详情 <ChevronRight className="w-4 h-4 ml-1" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}