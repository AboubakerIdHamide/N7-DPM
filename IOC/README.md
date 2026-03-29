# IOC — Inversion de Contrôle en Java

Ce projet a été réalisé dans le cadre d'un TP sur l'**Inversion de Contrôle (IoC)** et l'**Injection de Dépendances (DI)**. L'objectif est de montrer comment on peut progressivement déléguer la gestion des dépendances — d'abord à la main, ensuite via la réflexion Java, et enfin avec le framework Spring.

---

## Structure du projet

```
IOC/
├── pom.xml
├── config.txt
├── src/main/java/net/n7/
│   ├── dao/
│   │   ├── IDao.java
│   │   └── DaoImpl.java
│   ├── ext/
│   │   └── DaoImplV2.java
│   ├── metier/
│   │   ├── IMetier.java
│   │   └── MetierImpl.java
│   └── pres/
│       ├── pres1.java
│       ├── pres2.java
│       ├── presSpringXml.java
│       └── presSpringAnnotation.java
└── src/main/resources/
    └── config.xml
```

---

## Architecture

Le projet est organisé en trois couches :

```
Présentation  →  Métier  →  DAO
pres*.java       MetierImpl     DaoImpl / DaoImplV2
```

`MetierImpl` dépend de `IDao` et non de `DaoImpl` directement — c'est le principe du **couplage faible**. La couche métier applique la formule suivante :

```
calcul() = getData() x 180
```

---

## Les quatre approches d'injection

### Approche 1 — Instanciation manuelle (`pres1.java`)

L'objet DAO est créé à la main et passé directement au constructeur de `MetierImpl`.

```java
DaoImpl d = new DaoImpl();
MetierImpl metier = new MetierImpl(d);
System.out.println("RES= " + metier.calcul());
```

C'est la méthode la plus simple, mais elle impose de modifier le code source pour changer d'implémentation.

---

### Approche 2 — Injection dynamique par réflexion (`pres2.java`)

Les noms complets des classes sont stockés dans un fichier `config.txt`. Au démarrage, le programme les lit et instancie les objets via l'API de réflexion Java.

```
# config.txt
net.n7.dao.DaoImpl
net.n7.metier.MetierImpl
```

```java
Scanner scanner = new Scanner(new File("config.txt"));
Class cDao = Class.forName(scanner.nextLine());
IDao d = (IDao) cDao.getConstructor().newInstance();
```

Cette approche permet de changer d'implémentation sans recompiler, simplement en modifiant `config.txt`.

---

### Approche 3a — Spring avec configuration XML (`presSpringXml.java`)

Les beans sont déclarés dans `config.xml` et Spring se charge de les instancier et de les injecter.

```xml
<bean id="d" class="net.n7.ext.DaoImplV2"/>
<bean id="metier" class="net.n7.metier.MetierImpl">
    <constructor-arg ref="d"/>
</bean>
```

```java
ApplicationContext context = new ClassPathXmlApplicationContext("config.xml");
IMetier metier = context.getBean(IMetier.class);
System.out.println("RES=" + metier.calcul());
```

---

### Approche 3b — Spring avec annotations (`presSpringAnnotation.java`)

Spring scanne automatiquement le package `net.n7` et détecte les beans grâce aux annotations placées directement dans le code.

| Annotation    | Classe         | Rôle                                      |
|---------------|----------------|-------------------------------------------|
| `@Repository` | DaoImpl        | Déclare la classe comme bean DAO          |
| `@Repository` | DaoImplV2      | Idem pour la version alternative          |
| `@Service`    | MetierImpl     | Déclare la classe comme bean service      |
| `@Autowired`  | MetierImpl.dao | Injection automatique de la dépendance    |
| `@Qualifier`  | MetierImpl.dao | Précise quel bean injecter (`"DaoImpl"`)  |

```java
ApplicationContext context = new AnnotationConfigApplicationContext("net.n7");
IMetier metier = context.getBean(IMetier.class);
System.out.println("RES=" + metier.calcul());
```

---

## Dépendances Maven

```xml
<dependency>
    <groupId>org.springframework</groupId>
    <artifactId>spring-context</artifactId>
    <version>6.2.15</version>
</dependency>
```

Le projet utilise Java 17 et Spring 6.2.15 (`spring-core`, `spring-context`, `spring-beans`).

---

## Compilation et exécution

```bash
# Compiler le projet
mvn clean install

# Lancer une classe de présentation
mvn exec:java -Dexec.mainClass="net.n7.pres.presSpringAnnotation"
```

Pour `pres2`, le fichier `config.txt` doit se trouver dans le répertoire de travail au moment de l'exécution.

---

## Résultats attendus

Avec `DaoImpl` (valeur retournée : 12) :

```
Base de donnes
RES= 2160.0
```

Avec `DaoImplV2` (valeur retournée : 37) :

```
IOT
RES= 6660.0
```

---

## Notes

Le projet illustre bien la progression naturelle vers un conteneur IoC : on commence par câbler soi-même, on externalise la configuration dans un fichier, puis on laisse Spring gérer l'intégralité du cycle de vie des objets. Chaque étape réduit le couplage et améliore la maintenabilité du code.