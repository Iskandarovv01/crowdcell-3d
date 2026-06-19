import { useGameStore } from "../../game/gameStore";

export default function AboutModal() {
  const returnToMenu = useGameStore((state) => state.returnToMenu);

  return (
    <section className="screen">
      <div className="modal-panel">
        <button className="small-btn" onClick={returnToMenu}>
          Menyuga qaytish
        </button>
        <h2>Loyiha haqida</h2>
        <p>
          CrowdCell 3D - uyali avtomatlar asosida olomon harakatini modellashtirish va simulyatsiya qilishga
          mo'ljallangan 3D o'yin-simulyator. O'yinchi xavfsizlik operatori sifatida odamlar oqimini boshqaradi,
          tiqilinchni kamaytiradi va chiqish yo'llarini samarali tashkil qiladi. Tizim real shaxsni aniqlamaydi, barcha
          odamlar anonim Agent_ID orqali ifodalanadi.
        </p>
      </div>
    </section>
  );
}
