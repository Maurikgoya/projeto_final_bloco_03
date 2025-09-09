import { FacebookLogoIcon, InstagramLogoIcon, LinkedinLogoIcon } from "@phosphor-icons/react"

function Footer() {
  return (
      <footer className="flex justify-center bg-green-900 text-white">
        <div className="container flex flex-col items-center py-4">
          <p className="text-xl font-bold">
            Farmacia do Mauri | Copyright: 2025
          </p>
          <p className="text-lg">Acesse minhas redes sociais</p>
          <div className="flex gap-2">
            <a href="https://www.linkedin.com/in/maurigoya" target="_blank">
              <LinkedinLogoIcon size={48} weight="bold" />
            </a>
            <a href="https://www.instagram.com/rare_kendy" target="_blank">
              <InstagramLogoIcon size={48} weight="bold" />
            </a>
            <a href="https://www.facebook.com/Kendy.goya" target="_blank">
              <FacebookLogoIcon size={48} weight="bold" />
            </a>
          </div>
        </div>
      </footer>
  )
}

export default Footer
