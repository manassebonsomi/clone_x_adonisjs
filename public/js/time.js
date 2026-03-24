          const input = document.getElementById('medias-input');
          const container = document.getElementById('preview-container');

          input.addEventListener('change', function() {
            // On vide le container à chaque nouvelle sélection
            container.innerHTML = '';

            if (this.files) {
              Array.from(this.files).forEach(file => {
                const reader = new FileReader();

                reader.onload = function(e) {
                  // Création de la div de preview
                  const div = document.createElement('div');
                  div.className = "relative group";

                  div.innerHTML = `
                    <img src="${e.target.result}" class="w-full h-32 object-cover rounded-xl border border-gray-700">
                    <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center rounded-xl">
                      <span class="text-white text-xs font-bold">${(file.size / 1024).toFixed(1)} KB</span>
                    </div>
                  `;

                  container.appendChild(div);
                }

                reader.readAsDataURL(file);
              });
            }
          });
