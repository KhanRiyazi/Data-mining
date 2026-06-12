# Data Mining for Data Scientists — Essential IT Resources

> **One-stop reference** — official docs, algorithms, datasets, tools, and certifications. No filler. Just what works.

---

## 📌 Core Algorithms & Official Papers

| Algorithm | Type | Official Resource |
|-----------|------|--------------------|
| **Apriori** | Association | [Paper (VLDB 1994)](https://www.vldb.org/conf/1994/P487.PDF) |
| **FP-Growth** | Frequent Pattern | [Paper (SIGMOD 2000)](https://www.cs.sfu.ca/~jpei/publications/sigmod00.pdf) |
| **K-Means** | Clustering | [Original Paper (1967)](https://projecteuclid.org/euclid.bsmsp/1200512992) |
| **DBSCAN** | Density Clustering | [Paper (KDD 1996)](https://www.aaai.org/Papers/KDD/1996/KDD96-037.pdf) |
| **C4.5 / Decision Trees** | Classification | [Quinlan’s C4.5 (PDF)](https://www.rulequest.com/Personal/c4.5r2.pdf) |
| **k-NN** | Pattern Recognition | [IEEE Paper (1967)](https://ieeexplore.ieee.org/document/1053964) |
| **Naive Bayes** | Probabilistic | [Scikit-learn Guide](https://scikit-learn.org/stable/modules/naive_bayes.html) |
| **PCA** | Dim Reduction | [Jolliffe’s Book](https://link.springer.com/book/10.1007/b98835) |
| **PageRank** | Graph Mining | [Google Paper (Brin & Page)](http://infolab.stanford.edu/pub/papers/google.pdf) |

---

## 🛠️ Official Tool Links

### Python Libraries
- **Pandas** – [pandas.pydata.org](https://pandas.pydata.org/)
- **NumPy** – [numpy.org](https://numpy.org/)
- **Scikit-learn** – [scikit-learn.org](https://scikit-learn.org/)
- **PyOD (Anomaly Detection)** – [pyod.readthedocs.io](https://pyod.readthedocs.io/)
- **Mlxtend (Apriori/FP)** – [rasbt.github.io/mlxtend](http://rasbt.github.io/mlxtend/)
- **Imbalanced-learn** – [imbalanced-learn.org](https://imbalanced-learn.org/)

### Big Data Engines
- **Apache Spark MLlib** – [spark.apache.org/mllib](https://spark.apache.org/mllib/)
- **RapidMiner** – [rapidminer.com](https://rapidminer.com/)
- **KNIME** – [knime.com](https://www.knime.com/)
- **Weka** – [waikato.github.io/weka-wiki](https://waikato.github.io/weka-wiki/)

---

## 📂 Best Datasets (Official)

| Source | Link |
|--------|------|
| **UCI ML Repository** | [archive.ics.uci.edu](https://archive.ics.uci.edu/) |
| **Kaggle Datasets** | [kaggle.com/datasets](https://www.kaggle.com/datasets) |
| **Google Dataset Search** | [datasetsearch.research.google.com](https://datasetsearch.research.google.com/) |
| **AWS Open Data** | [registry.opendata.aws](https://registry.opendata.aws/) |
| **Data.gov** | [data.gov](https://data.gov/) |
| **Papers with Code** | [paperswithcode.com/datasets](https://paperswithcode.com/datasets) |

---

## 📖 Official Documentation & Standards

| Resource | Link |
|----------|------|
| **ACM SIGKDD** (Professional org) | [kdd.org](https://www.kdd.org) |
| **CRISP-DM Standard** (PDF) | [the-modeling-agency.com/crisp-dm.pdf](https://www.the-modeling-agency.com/crisp-dm.pdf) |
| **PMML (Data Mining Model Exchange)** | [dmg.org](https://dmg.org/) |
| **ISO/IEC 20546:2019 (Big Data)** | [iso.org/standard/70554](https://www.iso.org/standard/70554.html) |
| **Python 3 Docs** | [docs.python.org/3](https://docs.python.org/3/) |
| **Scikit-learn User Guide** | [scikit-learn.org/stable/user_guide.html](https://scikit-learn.org/stable/user_guide.html) |

---

## 🎓 Free Certifications & Courses

| Course | Provider | Link |
|--------|----------|------|
| **Data Mining Specialization (UIUC)** | Coursera | [coursera.org/specializations/data-mining](https://www.coursera.org/specializations/data-mining) |
| **Mining Massive Datasets** | Stanford | [mmds.org](http://mmds.org/) |
| **CS 345A: Data Mining** | Stanford | [web.stanford.edu/class/cs345a](http://web.stanford.edu/class/cs345a/) |
| **Google Data Analytics** | Grow with Google | [grow.google/data-analytics](https://grow.google/data-analytics) |

---

## 📘 Free Books (Official/Authorized PDFs)

| Book | Author | Link |
|------|--------|------|
| **Mining of Massive Datasets** | Leskovec, Rajaraman, Ullman | [mmds.org (free PDF)](http://www.mmds.org/) |
| **Pattern Recognition & ML** | Christopher Bishop | [Microsoft PDF](https://www.microsoft.com/en-us/research/uploads/prod/2006/01/Bishop-Pattern-Recognition-and-Machine-Learning-2006.pdf) |
| **Introduction to Data Mining** | Tan, Steinbach, Kumar | [umn.edu/~kumar/dmbook](https://www-users.cse.umn.edu/~kumar/dmbook/index.php) |

---

## 🌐 Research & Community

- **KDnuggets** – [kdnuggets.com](https://www.kdnuggets.com/)
- **Google Scholar** – [scholar.google.com](https://scholar.google.com/)
- **DBLP CS Bibliography** – [dblp.org](https://dblp.org/)
- **IEEE Xplore (Data Mining)** – [ieeexplore.ieee.org](https://ieeexplore.ieee.org/search/searchresult.jsp?query=data%20mining)
- **Reddit r/datamining** – [reddit.com/r/datamining](https://www.reddit.com/r/datamining/)

---

## ⚡ Quick Start Commands (Python)

```bash
# Install core data mining stack
pip install pandas numpy scikit-learn matplotlib seaborn mlxtend pyod imbalanced-learn

# Verify installation
python -c "import sklearn; print(sklearn.__version__)"