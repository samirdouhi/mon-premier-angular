import { Component, signal, computed, effect, linkedSignal, untracked } from '@angular/core';
import { Article } from '../article.model';

type Filtre = 'tous' | 'disponibles' | 'achetes';

const ARTICLES_PAR_DEFAUT: Article[] = [
  { id: 1, title: 'Course 1', buy: false },
  { id: 2, title: 'Course 2', buy: true },
  { id: 3, title: 'Course 3', buy: false },
];

// Charge la liste sauvegardée dans le navigateur (sinon, la liste par défaut)
function chargerArticles(): Article[] {
  try {
    const data = localStorage.getItem('articles');
    return data ? JSON.parse(data) : ARTICLES_PAR_DEFAUT;
  } catch {
    return ARTICLES_PAR_DEFAUT;
  }
}

@Component({
  selector: 'app-courses',
  imports: [],
  templateUrl: './courses.html',
  styleUrl: './courses.css',
})
export class Courses {

// SIGNAL : une donnée modifiable 

  articles = signal<Article[]>(chargerArticles());
  new = signal('');
  filtre = signal<Filtre>('tous');

  //2. ASREADONLY : une version en lecture seule 
  // Utile pour exposer un signal sans permettre de le modifier de l'extérieur

  articlesLecture = this.articles.asReadonly();

  // 3. COMPUTED : une valeur calculée automatiquement 

  avaibableArticles = computed(() => this.articles().filter(article => !article.buy));

  boughtArticles = computed(() => this.articles().filter(article => article.buy));

  emptyStock = computed(() => this.avaibableArticles().length === 0);

  progression = computed(() => {
    const total = this.articles().length;
    return total === 0 ? 0 : Math.round((this.boughtArticles().length / total) * 100);
  });

  filteredArticles = computed(() => {
    switch (this.filtre()) {
      case 'disponibles': return this.avaibableArticles();
      case 'achetes':     return this.boughtArticles();
      default:            return this.articles();
    }
  });

  canAdd = computed(() => this.new().trim().length > 0);

  // 4. LINKEDSIGNAL : calculé ET modifiable 
  // Par défaut = le 1er article de la liste filtrée,
  // mais on peut le changer à la main en cliquant sur un article

  selectedId = linkedSignal<number | null>(() => this.filteredArticles()[0]?.id ?? null);

  selectedArticle = computed(() =>
    this.articles().find(article => article.id === this.selectedId()) ?? null
  );

  constructor() {

    //  5. EFFECT : une action automatique à chaque changement ==========

    // Effect 1 : affiche les articles disponibles dans la console
    effect(() => {
      console.log('Available articles:', this.avaibableArticles());
    });

    // Effect 2 : sauvegarde automatique dans le navigateur
    effect(() => {
      try {
        localStorage.setItem('articles', JSON.stringify(this.articles()));
      } catch {
        // stockage indisponible : on ignore
      }
    });

    // 6. UNTRACKED : lire un signal SANS s'y abonner 
    // Cet effect se relance quand "progression" change,
    // mais PAS quand "filtre" change (lu avec untracked)
    effect(() => {
      const pourcentage = this.progression();
      const filtreActuel = untracked(() => this.filtre());
      console.log(`Progression : ${pourcentage}% (filtre : ${filtreActuel})`);
    });
  }

  //7. SET et UPDATE : modifier un signal ==========

  addArticle() {
    if (!this.canAdd()) return;
    const title = this.new().trim();

    // update : nouvelle valeur calculée à partir de l'ancienne
    this.articles.update(list => [
      ...list,
      { id: Math.max(0, ...list.map(a => a.id)) + 1, title: title, buy: false },
    ]);

    // set : remplace la valeur
    this.new.set('');
  }

  toggleBuy(id: number) {
    this.articles.update(list =>
      list.map(article =>
        article.id === id ? { ...article, buy: !article.buy } : article
      )
    );
  }

  removeArticle(id: number) {
    this.articles.update(list => list.filter(article => article.id !== id));
  }

  clearBought() {
    this.articles.update(list => list.filter(article => !article.buy));
  }

  changerFiltre(f: Filtre) {
    this.filtre.set(f);
  }

  selectArticle(id: number) {
    this.selectedId.set(id);   // on modifie le linkedSignal à la main
  }

  reset() {
    this.articles.set(ARTICLES_PAR_DEFAUT);
    this.filtre.set('tous');
  }
}