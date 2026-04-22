import { motion } from 'motion/react';
import { Link } from 'react-router';
import { ArrowRight, ChevronRight, Briefcase, Cpu, Database, Network } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

const SectionHeader = ({
  title,
  subtitle,
  className = '',
  titleClassName = '',
}: {
  title: string
  subtitle: string
  className?: string
  titleClassName?: string
}) => (
  <div className={`flex items-end gap-3 mb-8 sm:mb-12 pl-2 ${className}`}>
    <div className="relative flex items-center justify-center w-8 h-8 rounded-full border-4 border-blue-600">
      <div className="absolute w-2 h-2 bg-blue-400 rounded-full bottom-0 right-0 translate-x-1 translate-y-1 ring-2 ring-white" />
    </div>
    <div className="flex flex-col">
      <h2 className={`text-xl sm:text-2xl font-bold text-gray-900 leading-none mb-1 tracking-tight ${titleClassName}`}>{title}</h2>
      <span className="text-[10px] sm:text-xs text-gray-400 font-medium tracking-widest uppercase">{subtitle}</span>
    </div>
  </div>
);

export function Home() {
  const businessAreas = [
    {
      title: 'AI编程教育',
      subtitle: 'AI Programming Education',
      desc: 'AI编程教育业务板块，聚焦不同群体编程学习与技能提升需求，尤其助力不懂编程的人和非程序员群体轻松入门，掌握通过AI工具开发系统的能力，提供专业化、场景化AI编程教学与培训服务。',
      image:
        'https://images.unsplash.com/photo-1555949963-aa79dcee981c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      icon: Briefcase,
      color: 'bg-sky-600',
      link: '/solutions',
    },
    {
      title: '智能化升级',
      subtitle: 'Intelligent Upgrade',
      desc: '我们以软件+硬件相结合的方式，为各行业客户（如工厂）提供“智改数转”服务，通过硬件设备采集生产线实时数据、监测生产状态，搭配专属预警系统和智慧大屏，让生产数据可视化、异常情况及时预警，大大的提高生产效率。',
      image:
        'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      icon: Cpu,
      color: 'bg-indigo-600',
      link: '/solutions',
    },
    {
      title: '软硬件开发',
      subtitle: 'Software Development',
      desc: '承接企业官网、管理后台、商城系统、预约系统、会员系统、ERP/CRM/OA 系统、公众号、小程序、H5 页面等项目定制开发。',
      image:
        'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      icon: Database,
      color: 'bg-blue-600',
      link: '/solutions',
    },
    {
      title: '就业培训',
      subtitle: 'Employment Training',
      desc: '专注Java AI技术培训和分享，一对一学习辅助，春招/秋招/社招/跳槽等求职辅助，从2018年开始做面试辅导，辅导成功上岸学员3000+，八年风雨。',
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
      link: '/products#smart-canteen',
    },
    {
      title: '程序员求职网',
      subtitle: 'Java 面试与算法训练平台',
      desc: '聚焦 Java 面试题、算法训练和 AI 应用面试实战，形成可读、可练、可复盘的免费学习闭环。',
      image:
        '/qiuzhiwang-platform.png',
      icon: Briefcase,
      color: 'bg-cyan-600',
      link: '/products#qiuzhiwang',
    },
    {
      title: '智慧社区一体化',
      subtitle: '智能化社区治理应用成效',
      desc: '智慧社区一体化以物联网、大数据、AI 为支撑，打通安防、物业、停车、养老等场景，实现数据互通、一屏统管。以科技赋能基层治理，为居民提供安全、便捷、高效的智慧生活服务，打造宜居宜治的现代化社区。',
      image:
        '/zhihuishequanli.png',
      icon: Cpu,
      color: 'bg-indigo-600',
      link: '/products#smart-community',
    },
    {
      title: '智慧考核系统',
      subtitle: '芜湖市镜湖区政府考核系统',
      desc: '本考核系统以数字化流程替代传统考核模式，实现指标量化、过程留痕、自动评分，大幅提升政府工作执行效率。通过多维度数据归集与智能分析，形成可视化研判结果，为科学决策、精准施策提供数据支撑，推动治理提质增效。',
      image:
        '/jinghukaohexitong.png',
      icon: Network,
      color: 'bg-teal-600',
      link: '/products#smart-assessment',
    },
    {
      title: '同城恵养车',
      subtitle: '芜湖福耀玻璃总经销商汽车管理',
      desc: '同城惠养车聚焦汽车后市场，整合本地洗车、玻璃修复、汽车用品等优质服务商，为车主提供便捷可靠的到店与上门服务，助力门店高效拓客、数字化经营，打造同城养车一站式服务平台。',
      image:
        '/jinghukaohexitong.png',
      icon: Briefcase,
      color: 'bg-sky-600',
      link: '/products#tongcheng-car-care',
    },
    {
      title: '15分钟生活圈',
      subtitle: '张家山街道党群服务中心15分钟生活圈',
      desc: '智慧社区一体化以物联网、大数据、AI 为支撑，打通安防、物业、停车、养老等场景，实现数据互通、一屏统管。以科技赋能基层治理，为居民提供安全、便捷、高效的智慧生活服务，打造宜居宜治的现代化社区。',
      image:
        '/zhangjiashangjiedaoshehuishenghuo.png',
      icon: Database,
      color: 'bg-cyan-600',
      link: '/products#life-circle-15min',
    },
    {
      title: 'mes智能制造',
      subtitle: 'mes智能制造-智能化工厂',
      desc: 'MES 智能制造系统，打通生产全流程数据，实现计划、排产、质检、设备、物料一体化管控，打造透明化、自动化、可追溯的智能工厂，提升生产效率与质量，助力企业数字化转型升级。',
      image:
        '/meszhinengzhizao3.png',
      icon: Cpu,
      color: 'bg-indigo-600',
      link: '/products#mes-smart-manufacturing',
    },
    {
      title: '冠锋EPS智能化',
      subtitle: '冠锋EPS预警智能化系统',
      desc: '本系统覆盖原材料、板材生产全流程，含手机端与管理后台。手机端支持拍照入库、扫码出库；后台实现全环节监测管理，确保数据可追溯、流程规范化。',
      image:
        '/guanfenzhinenghua.png',
      icon: Network,
      color: 'bg-teal-600',
      link: '/products#guanfeng-eps',
    },
    
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      <section className="relative w-full h-[60vh] sm:h-[80vh] min-h-[400px] overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1760075999984-bbdea1f86b8d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
            alt="Futuristic Tech City"
            loading="eager"
            fetchPriority="high"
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
          <h2 className="mb-4 sm:mb-5 text-[24px] md:text-[36px] lg:text-[48px] font-bold leading-tight text-[#333]">
            关于我们
            <span className="ml-1.5 md:ml-2 text-sm md:text-lg lg:text-[24px] font-normal text-[#999]">About us</span>
          </h2>

          <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 items-center">
            <motion.div
              className="w-full lg:w-1/2"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
            >
              {/* <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6">芜湖数字流科技</h3> */}
              <div className="space-y-4 text-sm sm:text-base text-gray-600 leading-relaxed">
                <p>
                  芜湖数字流网络科技有限公司成立于2020年。线上线下一体化科技型公司，线上专注于编程教育、创新产品研发、AI 科技自媒体等领域的新兴互联网企业。线下专注于系统研发和数字化/智能化升级，计算机软硬件开发，网站、App、小程序、物联网技术研发等，主要面向企业、工厂、园区、门店以及创业团队，提供实用、稳定、易维护的互联网解决方案。
                </p>
                <p>
                  我们可承接企业官网、管理后台、商城系统、预约系统、会员系统、ERP/CRM/OA 系统、公众号、小程序、H5 页面等项目，支持从需求梳理、界面设计、前后端开发、接口对接到测试上线、后期维护的一站式服务，帮助客户提升品牌形象、优化业务流程、推进数字化建设。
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
