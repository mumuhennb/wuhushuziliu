import { motion } from 'motion/react';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { AmapLocationMap } from '../components/AmapLocationMap';

export function Contact() {
  const contactMethods = [
    {
      icon: Phone,
      title: '联系电话',
      content: '15155348740',
      subContent: '周一至周六 9:00-21:00',
      color: 'from-blue-600 to-cyan-600',
    },
    {
      icon: Mail,
      title: '电子邮箱',
      content: 'wuhushuziliu@163.com',
      subContent: '我们将在 24 小时内回复您',
      color: 'from-purple-600 to-pink-600',
    },
    {
      icon: MapPin,
      title: '公司地址',
      content: '安徽省芜湖市高新技术开发区',
      subContent: '创新大道188号科技大厦',
      color: 'from-orange-600 to-red-600',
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
            <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 mb-6">联系我们</h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              期待与您携手，共创数字化未来
              <br />
              我们的专业团队随时为您服务
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 -mt-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {contactMethods.map((method, index) => (
              <motion.div
                key={method.title}
                className="bg-white rounded-2xl p-8 shadow-xl border border-gray-200"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${method.color} flex items-center justify-center mb-6`}>
                  <method.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{method.title}</h3>
                <p className="text-gray-900 font-semibold mb-1">{method.content}</p>
                <p className="text-sm text-gray-500">{method.subContent}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">咨询方式</h2>
                <p className="text-gray-600">本页面仅提供联系方式展示，如需咨询请通过电话或邮件联系。</p>
              </div>

              <div className="space-y-4">
                <a
                  href="tel:15155348740"
                  className="block rounded-xl border border-gray-200 bg-white px-5 py-4 hover:border-blue-300 transition-colors"
                >
                  <p className="text-sm text-gray-500">电话咨询</p>
                  <p className="text-lg font-semibold text-gray-900">15155348740</p>
                </a>

                <a
                  href="mailto:wuhushuziliu@163.com"
                  className="block rounded-xl border border-gray-200 bg-white px-5 py-4 hover:border-blue-300 transition-colors"
                >
                  <p className="text-sm text-gray-500">邮箱咨询</p>
                  <p className="text-lg font-semibold text-gray-900">wuhushuziliu@163.com</p>
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">其他联系方式</h2>
                <p className="text-gray-600">您可以通过多种方式与我们取得联系。</p>
              </div>

              <div className="space-y-6 mb-8">
                <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 border border-blue-100">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center flex-shrink-0">
                      <Clock className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-2">工作时间</h4>
                      <p className="text-sm text-gray-700">周一至周六 9:00-21:00</p>
                    </div>
                  </div>
                </div>
              </div>

              <AmapLocationMap
                companyName="芜湖数字流网络科技有限公司"
                address="安徽省芜湖市高新技术开发区创新大道188号科技大厦"
              />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">常见问题</h2>
            <p className="text-gray-600">快速找到您关心的问题答案。</p>
          </motion.div>

          <div className="space-y-4">
            {[
              {
                q: '如何开始合作？',
                a: '您可以通过电话或邮件联系我们，我们的专业团队将与您沟通需求，并提供定制化解决方案。',
              },
              {
                q: '项目周期一般需要多久？',
                a: '项目周期根据需求而定。中小型项目一般 1-3 个月，大型项目一般 3-6 个月。我们采用敏捷开发，确保快速交付。',
              },
              {
                q: '提供售后技术支持吗？',
                a: '我们提供完善的售后技术支持，包括系统维护、故障排查和功能升级等，保障系统稳定运行。',
              },
            ].map((faq, index) => (
              <motion.div
                key={faq.q}
                className="bg-white rounded-xl p-6 border border-gray-200"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <h4 className="font-bold text-gray-900 mb-2">{faq.q}</h4>
                <p className="text-gray-600">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
