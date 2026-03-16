import Image from "next/image"

const Logo = () => {
  return (
    <div className="flex justify-center mt-5 ">
      <div className="relative size-40 ">
        <Image
        src="/logo.svg"
        alt="Logo Quiosco"
        fill
        />
      </div>
    </div>
  )
}

export default Logo
