export type Lang = "en" | "zh";
type Copy = readonly [string, string];
export const tr = (pair: Copy, lang: Lang) => pair[lang === "zh" ? 1 : 0];

type Entry = {
  heading: Copy;
  text: Copy;
  id?: string;
  figure?: keyof typeof figures;
  reference?: { url: string; title: Copy };
  film?: { name: string; alt: Copy; caption: Copy };
};
export type Study = {
  slug: string;
  media: string;
  title: Copy;
  method: Copy;
  intro: Copy;
  introLinks?: { url: string; title: Copy }[];
  description: Copy;
  alt: Copy;
  caption?: Copy;
  entries: Entry[];
  galleries?: {
    id: string;
    heading: Copy;
    films: { name: string; title: Copy; caption: Copy }[];
  }[];
  hands?: { name: Copy; text: Copy; figures?: (keyof typeof figures)[] }[];
  credit?: Copy;
  sources?: { url: string; name: string }[];
};

export const figures = {
  physicalRsi: {
    file: "physical-rsi.webp",
    width: 480,
    height: 360,
    alt: [
      "The ARX X5 dual-arm robot faces cups and colored blocks in the Newton RoboDojo scene.",
      "Newton RoboDojo 场景中的 ARX X5 双臂机器人，面前是杯子和彩色方块。",
    ],
    caption: [
      "The cover_blocks scene in Newton, rendered with OVRTX and the original RoboDojo assets. Image from the robodojo-newton report.",
      "Newton 中的 cover_blocks 场景，使用 OVRTX 和 RoboDojo 原版资产渲染。图片来自 robodojo-newton 项目报告。",
    ],
  },
  hydroComparison: {
    file: "hydro-tactile-comparison.png",
    width: 1280,
    height: 903,
    alt: [
      "TacSL and hydroelastic maps of nut contact, including normal and shear fields, depth and rendered RGB.",
      "螺母接触的 TacSL 与水弹性读出对照，包含法向与剪切分布、深度和合成 RGB。",
    ],
    caption: [
      "The first column reports TacSL normal force in N. The next three show hydroelastic pressure in Pa for the comparison, static and moving cases. The second row shows shear force in N. The bottom row pairs depth with synthetic RGB for each method.",
      "第一列是 TacSL 法向力（N），右侧三列是对照、静止和运动工况的水弹性压力（Pa），应按各自色标读图。第二行是剪切力（N），底行并列展示两种方法的深度与合成 RGB。",
    ],
  },
  frankaT: {
    file: "franka-embossed-t.jpg", width: 320, height: 320,
    alt: ["Franka fingertips pressing an embossed T, with a T on each pressure map.", "Franka 两指按压凸起的 T 形，两张压力图均出现 T 形轮廓。"],
    caption: ["Raised T · pressure on the ridge.", "凸起的 T 形，压力集中在凸棱上。"],
  },
  frankaO: {
    file: "franka-recessed-o.jpg", width: 320, height: 320,
    alt: ["A recessed O leaves a gap in each fingertip pressure map.", "两侧指尖的压力图上都能辨认出凹入 O 形留下的缺口。"],
    caption: ["Recessed O · the groove leaves a low-pressure outline.", "凹入的 O 形，沟槽在压力图上留下一圈低压轮廓。"],
  },
  release: {
    file: "cable-release-fit.webp",
    width: 1920,
    height: 960,
    alt: [
      "Measured points and fitted SLS trajectory at 150 mm along the cable.",
      "距夹持端 150 mm 处的实测点与 SLS 拟合轨迹。",
    ],
    caption: [
      "Vertical position 150 mm from the clamp. The chart shows all 31 samples. The fit excludes the first three frames.",
      "距夹持端 150 mm 处的垂向坐标，共 31 个采样点。评分排除前三帧。",
    ],
  },
  insertion: {
    file: "rj45-force-curves.webp",
    width: 1440,
    height: 960,
    alt: [
      "Axial and lateral force over time for five Piper recordings and a closed-loop simulation.",
      "五次 Piper 实测与闭环仿真的轴向力、横向合力随时间变化。",
    ],
    caption: [
      "Five development recordings are shown in gray and the simulated total force in blue. In the upper panel, the dashed and dotted lines separate the contact reaction from the added load.",
      "灰线为五次开发记录，蓝线为仿真总反力。上图还用虚线和点线分别表示接触反力与等效载荷。",
    ],
  },
  fingers: {
    file: "tactile-maps.webp",
    width: 1280,
    height: 976,
    alt: [
      "A constrained cube held by a Tesollo hand, with five separate force maps beneath.",
      "Tesollo 灵巧手接触受约束方块，下方是五个指尖各自的力图。",
    ],
    caption: [
      "At 4.00 s in the fixed-cube replay, each panel shows the force per sensing element. Numbers above each map give that finger’s total normal force.",
      "固定方块回放的 4.00 s 时刻。每个面板显示各感测单元的法向力，上方数字是该指的法向合力。",
    ],
  },
} as const;

export const studies: Study[] = [
  {
    slug: "physical-rsi",
    media: "physical-rsi",
    title: ["Physical RSI", "物理 RSI"],
    method: ["Ongoing research / Agent policy / Real2Sim", "进行中的研究 / Agent policy / Real2Sim"],
    intro: [
      "I’m exploring physical recursive self-improvement (RSI) and how simulation fidelity affects it. We use agent policies to investigate whether simulated scenes can help vision-language-action (VLA) and vision-language (VLM) models learn real physical interactions, and how policy feedback can guide iterative Real2Sim refinement.",
      "我正在探索物理世界中的递归自我改进（RSI），以及仿真真实性对这一过程的影响。我们借助 agent policy，检验仿真场景能否帮助视觉语言动作模型（VLA）和视觉语言模型（VLM）学习真实的物理交互，并探索用策略反馈推动 Real2Sim 自我迭代。",
    ],
    introLinks: [
      { url: "https://github.com/SamdianJ/robodojo-newton", title: ["GitHub · robodojo-newton", "GitHub · robodojo-newton"] },
      { url: "https://github.com/SamdianJ/robodojo-newton/blob/master/analysis/REPORT.md", title: ["Experiments and findings", "实验与阶段性发现"] },
    ],
    description: [
      "Exploring how simulation fidelity affects physical RSI, using agent policies to probe physical interactions and guide Real2Sim iteration.",
      "探索仿真真实性对物理 RSI 的影响，用 agent policy 检验物理交互，并推动 Real2Sim 自我迭代。",
    ],
    alt: [
      "ARX X5 dual-arm manipulation in the Newton RoboDojo scene.",
      "Newton RoboDojo 场景中的 ARX X5 双臂操作。",
    ],
    entries: [
      {
        id: "policy-as-probe",
        heading: ["Using policies to test the scene", "用策略检验仿真场景"],
        text: [
          "Our current testbed is robodojo-newton: five RoboDojo rigid-body tasks and the ARX X5 dual-arm robot ported to Newton. It retains the upstream task scoring, revises mass, friction and robot-control settings, and evaluates the official π0.5 checkpoint alongside LLM agent policies. Paired Isaac runs and action replays help separate scene discrepancies from policy failures.",
          "当前实验平台是 robodojo-newton：将 RoboDojo 的五个刚体任务和 ARX X5 双臂机器人迁移到 Newton，保留上游任务评分，修订质量、摩擦与机器人控制设置，并评测官方 π0.5 checkpoint 和 LLM agent 策略。通过与 Isaac 逐回合对照及动作回放，区分场景差异和策略自身的失败。",
        ],
        figure: "physicalRsi",
      },
      {
        id: "simulation-fidelity",
        heading: ["Which aspects of fidelity matter?", "哪些真实性会影响学习？"],
        text: [
          "We investigate visual appearance, contact dynamics and robot control separately. In the current cover_blocks comparisons, changing the renderer substantially shifted π0.5’s grasp target; restoring the upstream object masses and friction did not close the gap to Isaac. These results motivate controlled comparisons: a change in success rate alone does not establish that a policy has learned physical interaction.",
          "我们分别考察视觉外观、接触动力学和机器人控制的影响。当前 cover_blocks 对照中，更换渲染器明显改变了 π0.5 的抓取目标；恢复上游物体的质量和摩擦，并未消除与 Isaac 的差距。这些结果促使我们做更有针对性的对照：仅凭成功率变化，还不能判断策略是否学到了物理交互。",
        ],
      },
      {
        id: "real2sim-loop",
        heading: ["Policy feedback for Real2Sim", "用策略反馈迭代 Real2Sim"],
        text: [
          "We are exploring a loop in which agent policies expose failures and questionable interactions, physical evidence guides scene corrections, and the policies are evaluated again. The research question is whether repeated improvements to both the scene and the policy can support learning that carries over to the real world. The current repository provides simulation comparisons and failure analysis; the effect of this loop on VLA/VLM learning and real-world transfer remains under investigation.",
          "我们正在探索这样的闭环：agent policy 暴露失败与可疑交互，结合真实物理证据修正场景，再用策略重新验证。研究重点是，场景与策略的持续改进能否支持可迁移到真实世界的学习。当前仓库提供了仿真对照与失败分析；这一闭环对 VLA/VLM 学习和真机迁移的作用仍在验证中。",
        ],
      },
    ],
    credit: [
      "The scene image comes from robodojo-newton (analysis/report_assets/head_ovrtx.jpg). RoboDojo code, assets and training data belong to their respective authors.",
      "场景图片来自 robodojo-newton（analysis/report_assets/head_ovrtx.jpg）。RoboDojo 的代码、资产与训练数据归各自作者所有。",
    ],
  },
  {
    slug: "cable-rod-simulation",
    media: "direct-demo",
    title: ["Cable dynamics", "线缆动力学"],
    method: ["Cable Solver / DLO", "Cable Solver / DLO"],
    intro: [
      "Cable simulation is a challenge in robotic manipulation. I developed two approaches: a direct solver for XPBD/PD constraints in Newton and a discrete elastic rod (DER) plugin for MuJoCo.",
      "线缆仿真是机器人操作中的一个难点。我开发了两种求解方法，一种在 Newton 中直接求解 XPBD/PD 约束，另一种将离散弹性杆（DER）模型实现为 MuJoCo 插件。",
    ],
    description: [
      "A high-performance Newton solver for cables and branched harnesses, and a MuJoCo plugin based on discrete elastic rods.",
      "面向线缆与分支线束的 Newton 高性能求解器，以及基于离散弹性杆（DER）模型的 MuJoCo 插件。",
    ],
    alt: [
      "Real-time cable simulation of a factory routing task.",
      "基于真实工厂任务的实时线缆仿真。",
    ],
    entries: [
      {
        id: "direct-solver",
        heading: ["Newton Cable Direct Solver", "Newton Direct Solver"],
        text: [
          "My main cable solver models bending, twist and self-contact in branched harnesses, as well as contact with grippers and dexterous hands. In these cases, the direct solver improves accuracy and real-time performance over XPBD/VBD.",
          "这是我在线缆仿真上的主要工作。它能模拟分支线束的弯曲、扭转和自接触，也能处理线束与夹爪或灵巧手的接触。相比 XPBD/VBD，直接求解器在这些工况下有更高的精度和更好的实时性能。",
        ],
        reference: {
          url: "https://github.com/SamdianJ/DLO/tree/main/direct",
          title: [
            "GitHub · DLO/direct (private)",
            "GitHub 源码 · DLO/direct（私有）",
          ],
        },
        film: {
          name: "direct-demo",
          alt: [
            "Cable bending and twisting tests, followed by robotic cable routing and a multi-contact comparison.",
            "线缆弯曲与扭转测试、机械臂理线和多接触场景对照。",
          ],
          caption: [
            "1:29 · From bending and torsion tests to robot cable routing.",
            "1:29 · 从弯曲、扭转测试到机械臂理线。",
          ],
        },
      },
      {
        id: "mujoco-der",
        heading: ["MuJoCo Cable · DER prototype", "MuJoCo Cable · DER 原型"],
        text: [
          "This MuJoCo plugin models bending and twisting of one-dimensional flex elements using DER. In the prototype comparisons it was more accurate and efficient than the official plugin available at the time.",
          "这个 MuJoCo 插件基于 DER 模型，模拟一维 flex 的弯曲和扭转。在原型开发时的对照中，它比当时的官方插件更准确、更高效。",
        ],
        reference: {
          url: "https://github.com/SamdianJ/DLO/tree/main/mujoco_der",
          title: [
            "GitHub · DLO/mujoco_der (private)",
            "GitHub 源码 · DLO/mujoco_der（私有）",
          ],
        },
        film: {
          name: "mujoco-demo",
          alt: [
            "A gripper grasps a green plug beside a blue cabinet and lifts it with the cable attached.",
            "夹爪在蓝色机柜旁抓住绿色插头，连同线缆一起提起。",
          ],
          caption: [
            "0:55 · Lifting a tethered plug beside a cabinet.",
            "0:55 · 机柜旁的带线插头抓取与提起。",
          ],
        },
      },
    ],
  },
  {
    sources: [
      {
        name: "Newton Calibration",
        url: "https://github.com/SamdianJ/newton-calibration-public",
      },
      {
        name: "Calibration Examples",
        url: "https://github.com/SamdianJ/newton-calibration-examples",
      },
      { name: "TaskTuning", url: "https://github.com/SamdianJ/TaskTuning" },
    ],
    slug: "newton-tuning",
    media: "tasktuning-demo-v6",
    introLinks: [
      { url: "https://samdianj.github.io/TaskTuning/", title: ["TaskTuning project", "TaskTuning 项目主页"] },
      { url: "https://lnkd.in/p/g9uYSUkQ", title: ["Project on LinkedIn", "LinkedIn 项目介绍"] },
    ],
    title: ["Calibration", "仿真标定"],
    method: ["Real2Sim / System identification", "Real2Sim / 系统辨识"],
    intro: [
      "In collaboration with Ansys, I use physical measurements and CAE data to calibrate the RoboFinals RJ45 replug task.",
      "我与 Ansys 合作，结合实物测量和 CAE 数据，标定 RoboFinals 的 RJ45 插拔任务。",
    ],
    description: [
      "Designing experiments and using physical measurements to calibrate simulation parameters.",
      "基于真实物理证据的仿真参数标定及实验设计。",
    ],
    alt: [
      "A real cable replug task shown alongside its simulated counterpart.",
      "在真实的线缆插拔任务中对齐仿真和真实。",
    ],
    caption: [
      "TaskTuning’s full demo compares the real RJ45 task with its Newton reconstruction and shows how measurements and Ansys Motion simulations inform the insertion-force model.",
      "TaskTuning 完整演示将 RJ45 操作的实拍画面与 Newton 仿真并排对照，并展示如何用实测数据和 Ansys Motion 仿真标定插入力。",
    ],
    entries: [
      {
        id: "latch-release",
        heading: ["Reproducing successful replug trajectories and real failure modes", "不只是真实的成功，更有真实的失败"],
        text: [
          "I match successful trajectories from the robot and reproduce the same failure condition in simulation. Pressing the latch releases the plug. Pulling without pressing leaves it locked in the socket, so a policy cannot exploit the contact model to bypass the latch.",
          "我用真机轨迹对齐成功的插拔动作，也在仿真里复现同一个失败条件。指尖按住弹片时，夹爪能拔出插头；直接拉线时，插头仍锁在网口里。这样，策略就无法利用仿真的接触漏洞跳过解锁动作。",
        ],
        film: {
          name: "rj45-latch",
          alt: [
            "Paired Franka simulations showing a plug held by its latch and a plug released by the gripper.",
            "并排比较 Franka 按住弹片拔出插头，以及弹片仍扣在孔内的仿真回放。",
          ],
          caption: [
            "The final pair uses identical robot commands. The finger presses the latch on the left. Finger contact with the latch is disabled on the right.",
            "影片最后一组回放使用相同的机器人指令。左侧指尖压住弹片，右侧关闭了指尖与弹片的接触。",
          ],
        },
      },
      {
        id: "rj45-insertion",
        figure: "insertion",
        heading: ["Measuring the force to seat a plug", "插入网线需要多大的力？"],
        text: [
          "In a separate experiment, five insertions on a Piper robot gave peak axial forces of 11.03–11.59 N. Modelling the latch alone gave about 4.01 N. I used CAE to estimate how the metal contacts load the plug as it goes in. With that contribution included, the calibrated plug model peaked at 11.12 N. In the full Franka task, insertion force is still too high in the run checked.",
          "在独立的 Piper 真机实验中，五次插入测得的轴向力峰值为 11.03–11.59 N。只模拟弹片时，峰值约为 4.01 N。我用 CAE 估计金属触片随插入深度施加的载荷，将它计入后，插头模型的峰值达到 11.12 N。在已核查的 Franka 整机换孔记录中，插入力仍然偏高。",
        ],
        reference: {
          url: "https://samdianj.github.io/TaskTuning/",
          title: ["TaskTuning · Calibration experiments and measurements", "TaskTuning 标定主页 · 实物实验与测量结果"],
        },
      },
      {
        id: "measured-cable",
        figure: "release",
        reference: {
          url: "https://lnkd.in/p/g9uYSUkQ",
          title: ["Cable calibration experiment on LinkedIn", "线缆标定实验 · LinkedIn"],
        },
        heading: ["Cable stiffness and damping", "线缆的弯曲刚度与阻尼"],
        text: [
          "I calibrate bending stiffness and damping using measurements from real cables.",
          "我用真实线缆的测量数据标定弯曲刚度与阻尼。",
        ],
      },
    ],
  },
  {
    slug: "tactile-sensing",
    media: "tactile",
    title: ["Tactile sensing", "触觉仿真"],
    method: ["Tactile sensors / Contact mechanics", "触觉传感器 / 接触力学"],
    intro: [
      "I build tactile sensors in Newton that read the hydroelastic contact surface. A fingertip can tell where an object presses, how the load spreads and in which direction friction pulls.",
      "我在 Newton 中构建触觉传感器。即使物体被手指遮住，也能从指尖读出它压在哪里、载荷怎样分布，以及摩擦力朝哪个方向。",
    ],
    description: [
      "Tactile signals derived from simulated contact.",
      "基于接触仿真的触觉信号。",
    ],
    alt: [
      "Simulated tactile sensing on a model of a physical dexterous hand.",
      "基于真实灵巧手设计的仿真触觉模块。",
    ],
    caption: [
      "Tesollo DG-5F closing around a kinematically constrained cube. This RoboFinals demo uses DEX-01 fingertips and shows the five normal-force maps side by side.",
      "Tesollo DG-5F 五指合拢接触方块。这个 RoboFinals 案例使用 DEX-01 指尖，五幅图同步显示各指的法向力。录制时方块受运动学约束。",
    ],
    entries: [
      {
        id: "hydro-contact",
        heading: ["From contact surface to force map", "从接触面到指尖力图"],
        text: [
          "Newton represents the contact patch as small faces, each with an area, a normal and a pressure. My SensorTactile implementation projects those faces onto a grid attached to the fingertip. Each sensing element collects the normal load over its share of the patch. Dividing by the element area gives pressure in pascals. An optional hybrid mode uses this footprint to distribute the solver’s normal and tangential forces across the grid, preserving the total load.",
          "Newton 把接触区域表示成一组三角面，每个面都有面积、法向和压力。我实现的 SensorTactile 读取归并前的面片，把它们投影到固定在指尖的网格上。每个感测单元累加落在其中的法向载荷，再除以单元面积，得到压力（Pa）。还可以保留这张图的分布，用同一步求解得到的法向与切向合力分配各格读数，使整张图的合力与求解器一致。",
        ],
      },
      {
        id: "hydro-readout",
        figure: "hydroComparison",
        heading: ["Reading a nut’s imprint", "读出螺母的接触印迹"],
        text: [
          "In this Isaac Lab experiment, a nut presses into a simulated pad. The pressure field shows where its rim bears on the pad, while the shear field changes when the surfaces move relative to one another. A separate rendering step turns the depth image into tactile RGB. In the sequence, the ring appears, fades and returns.",
          "在这组 Isaac Lab 实验中，螺母压上指垫。压力图标出边缘承载的位置，剪切力图显示接触面相对运动时的切向响应。视觉读出再将深度图渲染成触觉 RGB。短片中可以看到环形印迹出现、变浅，再次显现。",
        ],
        film: {
          name: "hydro-tactile-rgb",
          alt: ["A ring-shaped contact imprint appears and fades in a synthetic tactile image.", "合成触觉图像中，环形接触印迹逐渐显现并变浅。"],
          caption: ["Hydroelastic tactile RGB over 24 simulation steps.", "水弹性触觉 RGB，连续 24 个仿真步。"],
        },
      },
    ],
    galleries: [
      {
        id: "gelpad-demos",
        heading: ["Deformable pad experiments", "凝胶指垫实验"],
        films: [
          {
            name: "sphere-pad-readout",
            title: ["Two pads grasp a sphere", "双指垫夹球"],
            caption: ["Synchronized indentation depth, false color and marker displacement from two simulated pads. At 4.17 s their peak indentations are 0.903 and 0.898 mm.", "左右两垫同步显示压入深度、伪彩色和标记点位移。4.17 秒时，两侧最大压深分别为 0.903 和 0.898 mm。"],
          },
          {
            name: "franka-uipc-pads",
            title: ["Franka with UIPC soft pads", "Franka 双指软垫"],
            caption: ["As the gripper closes on the block, the two UIPC pad images and marker grids update alongside the robot view.", "夹爪合拢接触方块时，两侧 UIPC 软垫的触觉图和标记点位移随动作更新。"],
          },
        ],
      },
    ],
    hands: [
      {
        name: ["Franka · two hydroelastic fingertips", "Franka · 双指水弹性触觉"],
        text: ["Two fingertip pads grasp patterned faces of a guided block. The pressure maps distinguish a raised T from a recessed O on both sides.", "两块指垫夹住带导向约束的方块。换用凸起 T 形或凹入 O 形表面，两侧压力图都能分辨出对应的轮廓。"],
        figures: ["frankaT", "frankaO"],
      },
      {
        name: ["Tesollo DG-5F · five DEX-01 fingertips", "Tesollo DG-5F · 五指 DEX-01"],
        text: [
          "Each fingertip supplies its own 32 × 32 normal-force map in the cube demo above. In a separate simulated load test, a 0.981 N load produced a settled reading of 0.98112 N and the reading returned to zero on release.",
          "上方抓箱子案例中，每根手指独立输出一张 32 × 32 法向力图。另一次仿真夹具验证施加了 0.981 N 的已知载荷，稳态读数为 0.98112 N，卸载后归零。",
        ],
        figures: ["fingers"],
      },
      {
        name: ["Piper · two tactile grids", "Piper · 双侧触觉网格"],
        text: ["In the Isaac Lab cork-stopper task, each jaw contributes an 8 × 8 × 3 hydroelastic contact grid. The task combines both grids with 37 state values into a 421-value policy observation.", "在 Isaac Lab 的软木塞抓取任务中，两侧夹爪各输出一张 8 × 8 × 3 水弹性接触网格，与 37 维状态合成 421 维策略观测。"],
      },
      {
        name: ["Wuji · optical fingertip configuration", "Wuji · 双手光学指尖配置"],
        text: ["The G1–Wuji teleoperation setup defines a GelSight Mini mount on each of the five fingertips of each hand. Each simulated sensor has its own frame output for recording.", "G1–Wuji 遥操作配置在左右手各五根指尖上定义了 GelSight Mini 的安装位置，每个模拟传感器都有独立的图像记录通道。"],
      },
    ],
    credit: [
      "DEX-01 sensor model by Analog Devices. Hand model by Tesollo. Simulation and readout integration in RoboFinals / Newton.",
      "DEX-01 指尖模型来自 Analog Devices，手模型来自 Tesollo。本地工作为 RoboFinals / Newton 仿真接入与读出验证。",
    ],
  },
  {
    slug: "monolithic-solver",
    media: "mono-grasp",
    title: ["Monolithic solver", "Monolithic 求解器"],
    method: ["Unified solver / SDF contact", "统一求解器 / SDF 接触"],
    intro: [
      "As a hand squeezes a flexible bottle, the wall dents and pushes back on the fingers. I develop an experimental solver in Newton that computes both motions in the same implicit time step.",
      "手指挤压柔性瓶身时，瓶壁向内凹陷，反力也会改变手指的运动。我在 Newton 中开发实验性的 Monolithic 求解器，让这两种响应在同一个隐式时间步内求出。",
    ],
    description: [
      "A unified solver using global Newton iterations for articulations, rigid bodies, cloth, elastic rods and soft solids.",
      "基于全局 Newton 法的统一求解器，支持关节、刚体、布料、弹性杆和软体。",
    ],
    alt: [
      "A dexterous hand grasps a flexible plastic bottle, deforming its walls.",
      "灵巧手抓握弹性塑料瓶，模拟真实的瓶身形变。",
    ],
    entries: [
      {
        heading: ["A shared system", "统一求解架构"],
        text: [
          "Articulations, free rigid bodies, tetrahedral solids, thin shells and rods each contribute their own equations. Contact couples them in one nonlinear system, so the same solve updates joint motion and material deformation.",
          "关节树、自由刚体、四面体软体、薄壳和弹性杆分别提供各自的动力学方程。接触项把这些方程耦合成一个非线性系统，一次求解同时更新关节运动和材料形变。",
        ],
      },
      {
        heading: ["SDF contact", "SDF 接触"],
        text: [
          "For contact with a mesh, the solver queries a signed distance field (SDF) at surface samples. The distance gives the gap or penetration and its gradient gives the normal. The resulting force acts on both participants. Cable-to-cable contact uses separate segment tests.",
          "处理网格表面接触时，求解器在采样点查询有符号距离场（SDF）。距离值给出间隙或穿透深度，梯度给出接触法向，接触力作用于双方。线缆之间的互碰则按线段单独检测。",
        ],
      },
      {
        heading: ["Newton iterations", "Newton 迭代"],
        text: [
          "Each iteration linearizes the current force imbalance. A preconditioned conjugate-gradient solve gives a correction direction. A backtracking line search tests the step against energy or residual criteria before updating the state.",
          "每轮先计算当前状态的力与力矩残差，再线性化方程，用预条件共轭梯度法求修正方向。回溯线搜索沿该方向试探步长，满足能量或残差判据后再更新状态。",
        ],
      },
    ],
    galleries: [
      {
        id: "modules",
        heading: ["Solver modules", "模块实验"],
        films: [
          {
            name: "mono-franka-soft",
            title: ["Soft solids · Franka grasp", "四面体软体 · Franka 抓取"],
            caption: [
              "The fingers close around a soft block, lift it and set it down. The inset follows the contact at the fingertips.",
              "夹爪闭合，抬起软块，再将它放下。局部视图同时显示指尖与软块的接触。",
            ],
          },
          {
            name: "mono-floating-hand",
            title: ["Articulations · floating hand", "关节系统 · 浮动基座手"],
            caption: [
              "An Allegro hand lifts a convex object. The palm can translate and rotate, and the fingers query a smooth SDF on the object.",
              "Allegro 手掌可平移和转动，手指通过凸包表面的平滑 SDF 求接触，合拢后将物体抬起。",
            ],
          },
          {
            name: "mono-cable-crossing",
            title: ["Elastic rods · crossing cables", "弹性杆 · 线缆互碰"],
            caption: [
              "Three cables fall across one another onto a table. Their centre lines show how segment contact supports the stack.",
              "三根线缆交叉落到桌面上。三条中心线的高度变化显示线段相互接触后如何堆叠。",
            ],
          },
        ],
      },
      {
        id: "gallery",
        heading: ["Gallery", "Gallery · 渲染演示"],
        films: [
          {
            name: "mono-bottle-pour",
            title: ["Opening and pouring a bottle", "双手开瓶与倾倒"],
            caption: [
              "One hand squeezes the bottle while the other removes the cap. The bottle tilts to pour into a glass, then the cap goes back on.",
              "一只手握紧瓶身，另一只手旋下瓶盖。瓶身随后倾斜，将饮料倒入杯中，再重新盖上瓶盖。",
            ],
          },
          {
            name: "mono-zipper",
            title: ["Inside a bag zipper", "旅行包的拉链机构"],
            caption: [
              "A cutaway follows the teeth through the slider’s Y-shaped channel and shows how they mesh when the bag closes and separate when it opens.",
              "从旅行包切换到拉头剖面，沿 Y 形导槽观察两排链齿在拉合时交错咬合、在拉开时分离。",
            ],
          },
          {
            name: "mono-dual-franka-routing",
            title: ["Two Franka arms route a cable", "双 Franka 机械臂绕柱布线"],
            caption: [
              "Two grippers guide the orange cable around three posts. The inset traces its path as the cable bends around each post.",
              "两只夹爪牵引橙色线缆，绕过面板上的三根导向柱。右侧示意图同步显示线缆在各柱之间的走向。",
            ],
          },
          {
            name: "mono-service-loop",
            title: ["Cable slack on a linear rail", "滑台往返时的线缆余量"],
            caption: [
              "A carriage slides away from the fixed cable end, drawing the hanging loop into a shallow arc. On the return stroke the slack drops back into a U.",
              "滑块沿导轨远离固定端时，悬垂的线缆从 U 形展开为浅弧。滑块返回后，预留的线长重新垂成 U 形。",
            ],
          },
        ],
      },
    ],
    credit: [
      "The hand on the Monolithic project cover is GraspIt! HumanHand20DOF, converted with GraspIt2URDF.",
      "Monolithic 项目的柔性瓶身抓取封面使用 GraspIt! HumanHand20DOF 手模型，经 GraspIt2URDF 转换。",
    ],
  },
];

export const localePath = (lang: Lang, path: string) =>
  (lang === "zh" ? "/zh" : "") + path;
export const mediaPath = (file: string) =>
  (process.env.NEXT_PUBLIC_BASE_PATH || "") + "/media/" + file;
