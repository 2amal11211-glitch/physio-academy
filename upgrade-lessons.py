from pathlib import Path

F = Path("src/components/physiology-lesson.tsx")
s = F.read_text(encoding="utf-8")
if "const extras" not in s:
    EXTRA = r'''type X = { intro: P; img: string; imgPage: string; goals: P[]; seqTitle: P; seq: P[]; terms: [string, string, P][] };
const file = "https://commons.wikimedia.org/wiki/Special:FilePath/";
const page = "https://commons.wikimedia.org/wiki/File:";

const extras: Record<string, X> = {
  "topic-2": {
    intro: ["الخلية هي أصغر وحدة حية قادرة على أداء وظائف الحياة. يعرض هذا الدرس تركيب غشائها، وكيف تنتقل المواد عبره، وكيف يحافظ الجسم على استقرار بيئته الداخلية التي تعيش فيها الخلايا.", "The cell is the smallest living unit. This lesson covers its membrane, how substances cross it, and how the body keeps the cells' internal environment stable."],
    img: "Cell_membrane_detailed_diagram_en.svg", imgPage: "Cell_membrane_detailed_diagram_en.svg",
    goals: [["وصف تركيب الغشاء والعضيات.", "Describe the membrane and organelles."], ["التمييز بين أنواع النقل.", "Differentiate transport types."], ["شرح جهد الراحة.", "Explain the resting potential."], ["تتبع حلقة التغذية الراجعة.", "Trace a feedback loop."]],
    seqTitle: ["حلقة تنظيم حرارة الجسم", "Temperature control loop"],
    seq: [["ارتفاع حرارة الجسم.", "Body temperature rises."], ["ترصده المستقبلات الحرارية.", "Thermoreceptors detect it."], ["يقارنه تحت المهاد بالقيمة المرجعية.", "The hypothalamus compares it with the set point."], ["تتوسع أوعية الجلد ويزداد التعرق.", "Skin vessels dilate and sweating increases."], ["تعود الحرارة نحو طبيعتها.", "Temperature returns toward normal."]],
    terms: [["الانتشار", "Diffusion", ["حركة المواد من التركيز الأعلى إلى الأقل.", "Movement from high to low concentration."]], ["الأسموزية", "Osmosis", ["حركة الماء عبر غشاء منفذ انتقائيًا.", "Water movement across a selective membrane."]], ["النقل النشط", "Active transport", ["نقل يستهلك طاقة.", "Transport that uses energy."]], ["الاتزان الداخلي", "Homeostasis", ["استقرار نسبي للبيئة الداخلية.", "A relatively stable internal environment."]]],
  },
  "topic-3": {
    intro: ["الجهاز العصبي يستقبل المعلومات ويعالجها ويصدر الأوامر. يعرض هذا الدرس كيف تتولد الإشارة العصبية وتنتقل، وكيف يتحكم الجهاز العصبي في الحركة.", "The nervous system receives, processes, and responds to information. This lesson covers how signals are generated and transmitted and how movement is controlled."],
    img: "Spinal_Cord_Sectional_Anatomy.png", imgPage: "Spinal_Cord_Sectional_Anatomy.png",
    goals: [["وصف تنظيم الجهاز العصبي.", "Describe nervous system organization."], ["شرح جهد الفعل.", "Explain the action potential."], ["وصف النقل المشبكي.", "Describe synaptic transmission."], ["تتبع قوس المنعكس.", "Trace a reflex arc."]],
    seqTitle: ["خطوات منعكس الرضفة", "Knee-jerk reflex steps"],
    seq: [["طرق وتر الرضفة.", "The patellar tendon is tapped."], ["تتمدد العضلة رباعية الرؤوس ومغازلها.", "The quadriceps and its spindles stretch."], ["ينقل العصبون الحسي الإشارة إلى الحبل الشوكي.", "The sensory neuron signals the spinal cord."], ["يتشابك مع العصبون الحركي.", "It synapses with the motor neuron."], ["تنقبض العضلة وتنبسط الركبة.", "The muscle contracts and the knee extends."]],
    terms: [["العصبون", "Neuron", ["خلية تنقل الإشارات العصبية.", "A signal-conducting cell."]], ["المشبك", "Synapse", ["موضع انتقال الإشارة بين خليتين.", "Junction between cells."]], ["الميالين", "Myelin", ["غمد يسرّع التوصيل.", "A sheath that speeds conduction."]], ["اللدونة العصبية", "Neuroplasticity", ["قدرة الجهاز العصبي على التكيف.", "The ability of the nervous system to adapt."]]],
  },
  "topic-4": {
    intro: ["العضلات الهيكلية تحوّل الطاقة الكيميائية إلى قوة وحركة. يعرض هذا الدرس تركيبها وآلية انقباضها ومصادر طاقتها وتكيفها مع التمرين.", "Skeletal muscle converts chemical energy into force and movement. This lesson covers its structure, contraction, energy, and adaptation."],
    img: "Muscular_System.jpg", imgPage: "Muscular_System.jpg",
    goals: [["وصف تركيب العضلة والقسيم.", "Describe muscle and sarcomere structure."], ["شرح اقتران الإثارة بالانقباض.", "Explain excitation-contraction coupling."], ["مقارنة أنواع الألياف.", "Compare fiber types."], ["التمييز بين أنواع الانقباض.", "Differentiate contraction types."]],
    seqTitle: ["من الإشارة إلى الانقباض", "From signal to contraction"],
    seq: [["يصل السيال إلى الوصلة العصبية العضلية.", "The impulse reaches the neuromuscular junction."], ["يتحرر الأستيل كولين.", "Acetylcholine is released."], ["ينتقل جهد الفعل عبر الأنابيب المستعرضة.", "The action potential travels down T tubules."], ["يخرج الكالسيوم ويرتبط بالتروبونين.", "Calcium is released and binds troponin."], ["يسحب الميوسين الأكتين.", "Myosin pulls actin."], ["يعاد ضخ الكالسيوم فترتخي العضلة.", "Calcium is pumped back and the muscle relaxes."]],
    terms: [["القسيم العضلي", "Sarcomere", ["وحدة الانقباض.", "The contractile unit."]], ["الوحدة الحركية", "Motor unit", ["عصبون حركي والألياف التي يغذيها.", "A motor neuron and its fibers."]], ["الانقباض اللامركزي", "Eccentric", ["انقباض تطول فيه العضلة.", "Contraction while lengthening."]], ["التضخم", "Hypertrophy", ["زيادة حجم الألياف.", "Increase in fiber size."]]],
  },
};

const navy ='''
    s = s.replace("const navy =", EXTRA, 1)
    s = s.replace("  const lesson = lessons[topic];", "  const lesson = lessons[topic];\n  const x = extras[topic];", 1)
    s = s.replace('''          <h1>{lesson ? lesson.title[i] : ar ? "هذا الدرس قيد الإعداد" : "This lesson is in preparation"}</h1>''', '''          <h1>{lesson ? lesson.title[i] : ar ? "هذا الدرس قيد الإعداد" : "This lesson is in preparation"}</h1>
          {x && <p>{x.intro[i]}</p>}
          {x && <p>{ar ? "المستوى: جامعي · المجال: علم وظائف الأعضاء" : "Level: Undergraduate · Field: Human Physiology"}</p>}''', 1)
    s = s.replace('<article className="content-main">', '''<article className="content-main">
            <h2>{ar ? "أهداف التعلم" : "Learning Objectives"}</h2>
            <ul>{x.goals.map((g) => <li key={g[1]}>{g[i]}</li>)}</ul>
            <figure style={{ margin: "25px 0", padding: 18, background: "#f4efe4" }}>
              <img src={file + x.img} alt={lesson.title[i]} style={{ width: "100%", maxHeight: 480, objectFit: "contain" }} loading="lazy" />
              <figcaption style={{ fontSize: 12 }}>
                <a href={page + x.imgPage} target="_blank" rel="noreferrer">{ar ? "مصدر الصورة وترخيصها: Wikimedia Commons" : "Image source and license: Wikimedia Commons"}</a>
              </figcaption>
            </figure>''', 1)
    s = s.replace('''              <section key={title[1]}>
                <h2>{title[i]}</h2>''', '''              <section key={title[1]} style={{ padding: 18, margin: "16px 0", border: "1px solid var(--line)", background: "#fbf8f1" }}>
                <h2>{title[i]}</h2>''', 1)
    s = s.replace('''            <h2>{ar ? "اختبر فهمك"''', '''            <h2>{x.seqTitle[i]}</h2>
            <ol>{x.seq.map((t) => <li key={t[1]}>{t[i]}</li>)}</ol>
            <h2>{ar ? "المصطلحات" : "Terminology"}</h2>
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <tbody>
                  {x.terms.map(([a, e, d]) => (
                    <tr key={e} style={{ borderBottom: "1px solid var(--line)" }}>
                      <td style={{ padding: 10 }}>{a}</td>
                      <td style={{ padding: 10 }}>{e}</td>
                      <td style={{ padding: 10 }}>{d[i]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <h2>{ar ? "اختبر فهمك"''', 1)
    s = s.replace('''          </article>''', '''            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              <Link href={`/${locale}/human-physiology/topic-${Number(topic.split("-")[1]) - 1}`} className="button-primary">{ar ? "الدرس السابق" : "Previous lesson"}</Link>
              <Link href={`/${locale}/human-physiology/topic-${Number(topic.split("-")[1]) + 1}`} className="button-primary">{ar ? "الدرس التالي" : "Next lesson"}</Link>
            </div>
          </article>''', 1)
    for needed in ["const extras", "const x = extras", "x.intro", "x.goals", "x.seq.map", "Previous lesson"]:
        if needed not in s:
            raise SystemExit("STOP: file is different, nothing changed")
    F.write_text(s, encoding="utf-8")
print("OK")
