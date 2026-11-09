export default function IntroSection() {
  return (
    <section className="relative overflow-hidden bg-zinc-950 text-white">
      <div
        className="absolute -right-24 -top-40 h-80 w-80 rounded-full bg-primary/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-1/3 h-48 w-96 rounded-full bg-primary/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <p className="mb-7 inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white/85 sm:text-base">
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
          Официальное уведомление Kondish · Статус на 03 ноября 2026 г.
        </p>

        <h1 className="max-w-5xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
          Временная недоступность основного сайта Kondish из-за кибератаки на хостинг-провайдера
          Beget
        </h1>

        <div className="mt-7 max-w-4xl space-y-5 text-base leading-relaxed text-white/75 sm:text-lg">
          <p>
            В ночь с <strong className="font-semibold text-white">1 на 2 ноября 2026 года</strong>{" "}
            на инфраструктуру дата-центра хостинг-провайдера{" "}
            <strong className="font-semibold text-white">Beget</strong> была совершена
            целенаправленная кибератака. Из-за этого основной сайт Kondish временно недоступен.
          </p>
          <p>
            <strong className="font-semibold text-white">Продажи и установка продолжаются:</strong>{" "}
            вы можете выбрать и заказать кондиционер по телефону. Мы продолжаем принимать заявки,
            консультировать по подбору техники и выполнять монтаж.
          </p>
        </div>
      </div>
    </section>
  );
}
