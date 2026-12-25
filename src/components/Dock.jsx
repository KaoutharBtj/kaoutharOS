// Dock : affiche les icônes et signale les clics. Aucune logique de fenêtre ici.
import terminalIcon from '../assets/terminal.png'
import vscodeIcon from '../assets/vscode.png'
import postmanIcon from '../assets/postman.png'
import dockerIcon from '../assets/docker.png'

function Dock({ onAppClick }) {
    function handleDockClick(appId) {
        onAppClick(appId);
    }

    return (
        <div className="
            fixed bottom-5 left-1/2 -translate-x-1/2 z-[5000]
            flex items-center gap-3
            px-5 py-3
            rounded-2xl
           bg-[#3A3A3C]/60 backdrop-blur-2xl border border-[#48484A]
            shadow-2xl
        ">

            <button
                onClick={() => handleDockClick("terminal")}
                className="w-14 h-14 transition-transform duration-200 hover:scale-125"
            >
                <img
                    src={terminalIcon}
                    alt="Terminal"
                    className="w-full h-full object-contain"
                />
            </button>

            <button
                onClick={() => handleDockClick("vscode")}
                className="w-14 h-14 transition-transform duration-200 hover:scale-125"
            >
                <img
                    src={vscodeIcon}
                    alt="VS Code"
                    className="w-full h-full object-contain"
                />
            </button>

            <button
                onClick={() => handleDockClick("postman")}
                className="w-14 h-14 transition-transform duration-200 hover:scale-125"
            >
                <img
                    src={postmanIcon}
                    alt="Postman"
                    className="w-full h-full object-contain"
                />
            </button>

            <button
                onClick={() => handleDockClick("docker")}
                className="w-14 h-14 transition-transform duration-200 hover:scale-125"
            >
                <img
                    src={dockerIcon}
                    alt="Docker"
                    className="w-full h-full object-contain"
                />
            </button>

        </div>
    );
}

export default Dock