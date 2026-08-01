import MessageForm from '../../components/forms/MessageForm'

export default function CreatePage() {
  return (
    <div className="glass p-6 rounded-2xl">
      <h2 className="text-2xl font-semibold mb-4">لوحة إنشاء الرسالة</h2>
      <MessageForm />
    </div>
  )
}
