import React, { memo, useState } from "react";
import { useTranslation } from "react-i18next";

const REFS = [
  {
    doi: "10.1111/bdi.12556",
    cite: "Goldstein BI, Birmaher B, Carlson GA, DelBello MP, Findling RL, Fristad M, et al. The ISBD Task Force report on pediatric bipolar disorder. Bipolar Disord. 2017;19(7):524–543.",
  },
  {
    doi: "10.1111/bdi.12881",
    cite: "Leibenluft E. Chronic irritability in children is not pediatric bipolar disorder: Implications for treatment. Bipolar Disord. 2020;22(2):195–196.",
  },
  {
    doi: "10.1176/appi.ajp.2015.15060833",
    cite: "Wiggins JL, Brotman MA, Adleman NE, Kim P, Oakes AH, Reynolds RC, et al. Neural Correlates of Irritability in Disruptive Mood Dysregulation and Bipolar Disorders. Am J Psychiatry. 2016;173(7):722–730.",
  },
  {
    doi: "10.1111/bdi.12609",
    cite: "Yatham LN, Kennedy SH, Parikh SV, Schaffer A, Bond DJ, Frey BN, et al. CANMAT and ISBD 2018 guidelines for the management of patients with bipolar disorder. Bipolar Disord. 2018;20(2):97–170.",
  },
  {
    doi: "10.1111/bdi.13466",
    cite: "Weintraub MJ, Ichinose MC, Zinberg J, Morgan-Fleming G, Wilkerson CA, Brown RD, Miklowitz DJ. Behavioral skill practice in a 6-month randomized trial of family-focused therapy for adolescents with bipolar and depressive mood disorders. Bipolar Disord. 2024;26(7):733–743.",
  },
  {
    doi: "10.1016/j.jaac.2021.03.021",
    cite: "DelBello MP, Tocco M, Pikalov A, Deng L, Goldman R. Tolerability, safety, and effectiveness of two years of treatment with lurasidone in children and adolescents with bipolar depression. J Am Acad Child Adolesc Psychiatry. 2022;61(2):272–283.",
  },
];

export default memo(function PediatricBipolarPanel() {
  const { i18n } = useTranslation();
  const isTr = i18n.language === "tr";
  const [tab, setTab] = useState("diff");

  return (
    <details className="threshold-experiment camhs-panel">
      <summary>
        {isTr
          ? "Çocuk ve Ergen Bipolar Bozukluğu · YDDDB / DEHB Ayırıcı Tanı ve İzlem (ÇRS Modülü)"
          : "Pediatric Bipolar Disorder · DMDD / ADHD Differential & Care (CAMHS Module)"}
      </summary>

      <p className="camhs-badge">
        {isTr
          ? "✎ Uyarlayanın eklediği ÇRS öğretim modülü · Özgün simülasyon katsayılarından bağımsızdır; tanı veya reçete yerine geçmez."
          : "✎ Adapter's CAMHS teaching module · Separate from the original simulation parameters; educational only, not for diagnosis or prescribing."}
      </p>

      <div className="camhs-tabs" role="tablist" aria-label={isTr ? "ÇRS modül bölümleri" : "CAMHS module sections"}>
        <button type="button" role="tab" aria-selected={tab === "diff"} onClick={() => setTab("diff")}>
          {isTr ? "Ayırıcı Tanı (BD · YDDDB · DEHB)" : "Differential (BD · DMDD · ADHD)"}
        </button>
        <button type="button" role="tab" aria-selected={tab === "care"} onClick={() => setTab("care")}>
          {isTr ? "Tedavi & İzlem İlkeleri" : "Treatment & Monitoring"}
        </button>
        <button type="button" role="tab" aria-selected={tab === "refs"} onClick={() => setTab("refs")}>
          {isTr ? `Doğrulanmış Kaynaklar (${REFS.length} DOI)` : `Verified Sources (${REFS.length} DOIs)`}
        </button>
      </div>

      {tab === "diff" && (
        <div className="camhs-grid">
          <article className="camhs-card camhs-card-bd">
            <h4>{isTr ? "Pediatrik Bipolar (BD-I / BD-II)" : "Pediatric Bipolar (BD-I / BD-II)"}</h4>
            <ul>
              <li><strong>{isTr ? "Gidişat:" : "Course:"}</strong> {isTr ? "Belirgin epizodik değişim — çocuğun olağan başlangıç halinden açıkça ayrılan dönemler (mani ≥7 gün, hipomani ≥4 gün)." : "Distinct episodic shifts departing clearly from the youth's usual baseline (mania ≥7 days, hypomania ≥4 days)."}</li>
              <li><strong>{isTr ? "Uyku:" : "Sleep:"}</strong> {isTr ? "Azalmış uyku gereksinimi (ör. 3–4 saat uyuyup sabah dinç uyanma — uykusuzluktan farklıdır)." : "Decreased need for sleep (feeling rested after 3–4 hours — distinct from insomnia)."}</li>
              <li><strong>{isTr ? "Çekirdek belirtiler:" : "Core features:"}</strong> {isTr ? "Öforik/yükselmiş duygudurum veya dönem içi aşırı irritabiliteye eşlik eden grandiyozite, düşünce uçuşması, artmış amaçlı etkinlik." : "Elation or episodic severe irritability paired with grandiosity, flight of ideas, and increased goal-directed activity."}</li>
              <li><strong>{isTr ? "Nörobiyoloji & Seyir:" : "Neurobiology & Course:"}</strong> {isTr ? "Yetişkin bipolar bozuklukla süreklilik gösterir; aile öyküsü güçlü bir risk belirtecidir (Goldstein / ISBD, 2017)." : "Shows continuity with adult bipolar disorder; family history is a strong risk indicator (Goldstein / ISBD, 2017)."}</li>
            </ul>
          </article>

          <article className="camhs-card camhs-card-dmdd">
            <h4>{isTr ? "YDDDB (DMDD — Kronik İrritabilite)" : "DMDD (Chronic Irritability)"}</h4>
            <ul>
              <li><strong>{isTr ? "Gidişat:" : "Course:"}</strong> {isTr ? "Epizodik değil, süreğen (≥12 ay); şiddetli öfke patlamalarının arasında da hemen her gün süren irritabl/öfkeli duygudurum." : "Chronic and non-episodic (≥12 months); persistent irritable mood nearly every day between severe temper outbursts."}</li>
              <li><strong>{isTr ? "Uyku:" : "Sleep:"}</strong> {isTr ? "Uykuya dalma güçlüğü olabilir ancak gerçek “azalmış uyku gereksinimi” beklenmez." : "Sleep-onset difficulty may occur, but true decreased need for sleep is not characteristic."}</li>
              <li><strong>{isTr ? "Çekirdek ayrım:" : "Key distinction:"}</strong> {isTr ? "Kronik irritabilite pediatrik bipolar bozukluk değildir; farklı nöral işleme örüntüleri gösterir (Leibenluft, 2020; Wiggins, 2016)." : "Chronic irritability is not pediatric bipolar disorder and shows distinct neural correlates (Leibenluft, 2020; Wiggins, 2016)."}</li>
              <li><strong>{isTr ? "Uzun dönem risk:" : "Longitudinal risk:"}</strong> {isTr ? "Erişkinlikte bipolar bozukluktan çok unipolar depresyon ve kaygı bozukluklarıyla ilişkilidir." : "Predicts adult unipolar depression and anxiety disorders rather than classic bipolar I/II disorder."}</li>
            </ul>
          </article>

          <article className="camhs-card camhs-card-adhd">
            <h4>{isTr ? "DEHB (Dikkat Eksikliği / Hiperaktivite)" : "ADHD"}</h4>
            <ul>
              <li><strong>{isTr ? "Gidişat:" : "Course:"}</strong> {isTr ? "12 yaş öncesi başlayan, yıllar içinde süreğen seyreden nörogelişimsel örüntü (epizotlarla gelip gitmez)." : "Persistent neurodevelopmental pattern beginning before age 12 rather than discrete mood episodes."}</li>
              <li><strong>{isTr ? "Örtüşen belirtiler:" : "Overlapping signs:"}</strong> {isTr ? "Çok konuşma, dikkat dağınıklığı, motor hareketlilik ve dürtüsellik her iki tabloda da görülür; tek başına mani kanıtı değildir." : "Talkativeness, distractibility, hyperactivity and impulsivity overlap and do not alone establish mania."}</li>
              <li><strong>{isTr ? "Ayırt edici sorular:" : "Distinguishing clues:"}</strong> {isTr ? "Grandiyozite, dönemsel öfori, azalmış uyku gereksinimi ve döneme özgü belirgin işlev değişimi bipolar lehinedir." : "Grandiosity, episodic elation, decreased need for sleep and episodic functional change point toward mania."}</li>
              <li><strong>{isTr ? "Eş tanı notu:" : "Comorbidity note:"}</strong> {isTr ? "İki tablo birlikte bulunabilir; psikostimülan düşünülüyorsa önce duygudurum stabilizasyonu değerlendirilir." : "Both conditions can co-occur; when stimulants are considered, mood stabilization is prioritized first."}</li>
            </ul>
          </article>
        </div>
      )}

      {tab === "care" && (
        <div className="camhs-care-list">
          <div className="camhs-care-item">
            <strong>{isTr ? "1. Akut Mani & İdame Tedavisi (ISBD / CANMAT)" : "1. Acute Mania & Maintenance (ISBD / CANMAT)"}</strong>
            <p>{isTr
              ? "Lityum (ABD'de ≥7 yaş onaylı) ve seçilmiş ikinci kuşak antipsikotikler (aripiprazol, risperidon, ketiapin) pediatrik bipolar mani ve idamede temel kanıt tabanını oluşturur. Lityumda böbrek/tiroid işlevleri ve serum düzeyi; atipik antipsikotiklerde kilo/BKİ persantili, açlık glukoz, lipid ve gerektiğinde prolaktin düzenli izlenir (Goldstein 2017; Yatham 2018)."
              : "Lithium (FDA-approved ≥7 years) and selected second-generation antipsychotics (aripiprazole, risperidone, quetiapine) anchor the evidence base for pediatric mania and maintenance. Lithium requires renal, thyroid and level monitoring; SGAs require structured weight/BMI percentile, fasting glucose, lipid and prolactin monitoring (Goldstein 2017; Yatham 2018)."}</p>
          </div>
          <div className="camhs-care-item">
            <strong>{isTr ? "2. Pediatrik Bipolar Depresyon & Antidepresan Riski" : "2. Pediatric Bipolar Depression & Antidepressant Caution"}</strong>
            <p>{isTr
              ? "Bipolar depresyonda tek başına antidepresan (SSRI) kullanımı maniye kayış veya ajitasyon riskini artırabilir; lurasidon (10–17 yaş, DelBello 2022) ve duygudurum dengeleyici temelli yaklaşımlar ön plandadır. Simülasyonda “SSRI Tek Başına” ile “SSRI + Lityum” senaryolarını karşılaştırarak bu dengeyi görsel olarak inceleyebilirsiniz."
              : "Unopposed antidepressant (SSRI) monotherapy in bipolar depression carries risk of affective switch or activation; lurasidone (ages 10–17, DelBello 2022) and mood-stabilizer-anchored regimens are preferred. Compare the 'SSRI Alone' vs 'SSRI + Lithium' presets above to visualize this balance."}</p>
          </div>
          <div className="camhs-care-item">
            <strong>{isTr ? "3. Psikososyal Temel: Aile Odaklı Terapi (FFT) & Uyku Ritmi" : "3. Psychosocial Pillar: Family-Focused Therapy (FFT) & Sleep Rhythm"}</strong>
            <p>{isTr
              ? "İlaç tedavisine eklenen Aile Odaklı Terapi (psikoeğitim, iletişim ve problem çözme becerileri pratiği — Weintraub & Miklowitz 2024) ve düzenli uyku-uyanıklık ritminin korunması, ergenlerde yineleme riskini ve aile içi yüksek duygu dışavurumunu azaltmada kanıta dayalı destektir."
              : "Adjunctive Family-Focused Therapy (psychoeducation, communication and problem-solving skill practice — Weintraub & Miklowitz 2024) alongside regular sleep–wake routines strengthens relapse prevention and family functioning in youth with bipolar spectrum disorders."}</p>
          </div>
        </div>
      )}

      {tab === "refs" && (
        <ol className="camhs-refs">
          {REFS.map(r => (
            <li key={r.doi}>
              {r.cite}{" "}
              <a href={`https://doi.org/${r.doi}`} target="_blank" rel="noopener noreferrer">
                doi:{r.doi}
              </a>
            </li>
          ))}
        </ol>
      )}
    </details>
  );
});
