import { Header } from '@/components/header';
import { Nav } from '@/components/nav';
import { recipes, Recipe } from '@/lib/recipes';
import { ClientOnly } from '@/components/client-only';

function RecipeCard({ recipe }: { recipe: Recipe }) {
  const cardColors: { [key: string]: string } = {
    'goiaba': 'bg-gradient-to-r from-pink-50 to-rose-50 border-pink-200',
    'mamao': 'bg-gradient-to-r from-orange-50 to-amber-50 border-orange-200',
    'alecrim': 'bg-gradient-to-r from-blue-50 to-sky-50 border-blue-200',
    'manjericao': 'bg-gradient-to-r from-purple-50 to-violet-50 border-purple-200',
    'hortela': 'bg-gradient-to-r from-green-50 to-emerald-50 border-green-200',
    'babosa': 'bg-gradient-to-r from-green-100 to-emerald-100 border-green-200',
    'cavalinha': 'bg-gradient-to-r from-stone-50 to-slate-100 border-stone-200',
    'cannabis': 'bg-gradient-to-r from-teal-50 to-green-100 border-teal-200',
    'amora': 'bg-gradient-to-r from-fuchsia-50 to-pink-100 border-fuchsia-200',
    'camomila': 'bg-gradient-to-r from-yellow-50 to-amber-100 border-yellow-200',
    'arruda': 'bg-gradient-to-r from-green-100 to-green-200 border-green-300',
    'boldo': 'bg-gradient-to-r from-green-100 to-lime-200 border-green-300',
  };

  const titleColors: { [key: string]: string } = {
    'goiaba': 'text-pink-800', 'mamao': 'text-orange-800', 'alecrim': 'text-blue-800',
    'manjericao': 'text-purple-800', 'hortela': 'text-green-800', 'babosa': 'text-green-800',
    'cavalinha': 'text-stone-800', 'cannabis': 'text-teal-800', 'amora': 'text-fuchsia-800',
    'camomila': 'text-yellow-800', 'arruda': 'text-green-900', 'boldo': 'text-green-900',
  };
   const textColors: { [key: string]: string } = {
    'goiaba': 'text-pink-700', 'mamao': 'text-orange-700', 'alecrim': 'text-blue-700',
    'manjericao': 'text-purple-700', 'hortela': 'text-green-700', 'babosa': 'text-green-700',
    'cavalinha': 'text-stone-700', 'cannabis': 'text-teal-700', 'amora': 'text-fuchsia-700',
    'camomila': 'text-yellow-700', 'arruda': 'text-green-700', 'boldo': 'text-green-700',
  };
   const stepColors: { [key: string]: string } = {
    'goiaba': 'bg-pink-500', 'mamao': 'bg-orange-500', 'alecrim': 'bg-blue-500',
    'manjericao': 'bg-purple-500', 'hortela': 'bg-green-500', 'babosa': 'bg-green-500',
    'cavalinha': 'bg-stone-500', 'cannabis': 'bg-teal-500', 'amora': 'bg-fuchsia-500',
    'camomila': 'bg-yellow-500', 'arruda': 'bg-green-800', 'boldo': 'bg-green-800',
  };
  
  const colorKey = recipe.key;

  return (
    <div className={`recipe-card p-8 rounded-2xl border-2 shadow-lg transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 ${cardColors[colorKey]}`}>
      <div className="text-center mb-6">
        <div className="text-5xl mb-4">🧼</div>
        <h3 className={`text-3xl font-serif font-bold mb-2 ${titleColors[colorKey]}`}>{recipe.title}</h3>
        <h4 className={`text-2xl font-serif mb-3 ${textColors[colorKey]}`}>{recipe.herb}</h4>
        <p className={`text-lg ${textColors[colorKey]}`}>{recipe.description}</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h4 className={`text-xl font-semibold mb-4 ${textColors[colorKey]}`}>Ingredientes</h4>
          <ul className="space-y-3">
            {recipe.ingredients.map((item, index) => (
              <li key={index} className="ingredient-item p-3 rounded-lg border hover:bg-green-50/50" style={{borderColor: recipe.color+'33'}}>
                <strong className={titleColors[colorKey]}>{item.name}:</strong> {item.amount}
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm">
          {recipe.steps ? (
             <>
              <h4 className={`text-xl font-semibold mb-4 ${textColors[colorKey]}`}>Modo de Preparo</h4>
              <div className="space-y-4">
                  {recipe.steps.map((step, index) => (
                  <div key={index} className="flex items-start">
                      <div className={`text-white text-sm font-bold w-8 h-8 rounded-full flex items-center justify-center mr-3 mt-1 shrink-0 ${stepColors[colorKey]}`}>
                          {index + 1}
                      </div>
                      <p className="text-gray-700 text-sm">{step}</p>
                  </div>
                  ))}
              </div>
            </>
          ) : (
            <>
              <h4 className={`text-xl font-semibold mb-4 ${textColors[colorKey]}`}>Indicações Especiais</h4>
               <div className="space-y-3 text-sm text-gray-700">
                  {recipe.indications?.idealFor && (
                     <div className="bg-blue-50 p-3 rounded-lg">
                        <strong className="text-blue-800">Ideal para pessoas com:</strong>
                        <ul className="mt-2 ml-3 space-y-1">
                          {recipe.indications.idealFor.map((item, i) => <li key={i}>• {item}</li>)}
                        </ul>
                    </div>
                  )}
                  {recipe.indications?.bestTime && (
                    <div className="bg-yellow-50 p-3 rounded-lg">
                        <strong className="text-yellow-800">Melhor horário:</strong>
                        <p className="text-yellow-700 mt-1">{recipe.indications.bestTime}</p>
                    </div>
                  )}
              </div>
            </>
          )}
        </div>
      </div>
       {recipe.warning && (
        <div className="mt-6 bg-red-50 border-l-4 border-red-400 p-4 rounded-r-lg">
            <p className="text-red-700 text-sm">
                <strong>⚠️ {recipe.warning}</strong>
            </p>
        </div>
      )}
    </div>
  );
}

export default function ReceitasPage() {
  return (
    <>
      <ClientOnly>
        <Header />
        <Nav activePath="/receitas"/>
      </ClientOnly>
      <main className="max-w-6xl mx-auto px-6 py-8">
        <section id="recipes" className="section-content active">
            <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
                <h2 className="text-3xl font-serif font-bold text-green-800 mb-8 text-center">
                    📖 Receitas de Sabonetes Funcionais
                </h2>
                
                <div className="space-y-8">
                    {recipes.map(recipe => (
                        <RecipeCard key={recipe.key} recipe={recipe} />
                    ))}
                </div>
            </div>
        </section>
      </main>
    </>
  );
}

    