export default function Form() {
  return (
    <form action="" className="text-black p-4 lg:p-8">
      <label htmlFor="nombre" className="text-black">
        Nombre:
      </label>
      <input
        type="text"
        id="nombre"
        name="nombre"
        required
        className="border border-[#EF7925] p-2 rounded-md"
      />
      <br className="my-2" />
      <label htmlFor="email" className="text-black">
        Email:
      </label>
      <input
        type="email"
        id="email"
        name="email"
        required
        className="border border-[#EF7925] p-2 rounded-md"
      />
      <br className="my-2" />
      <br />
      <button
        type="submit"
        className="bg-[#EF7925] text-white px-4 py-2 rounded-md"
      >
        Enviar
      </button>
    </form>
  );
}
