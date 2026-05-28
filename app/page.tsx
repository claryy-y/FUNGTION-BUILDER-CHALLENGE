'use client';

import { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { CheckCircle2, AlertCircle, Trophy, HelpCircle, X } from 'lucide-react';
import {
  FunctionParams,
  Mission,
  FunctionType,
  validateMission,
  ValidationResult,
} from '@/lib/validationUtils';
import { missions, getRandomMission } from '@/lib/missions';
import { generateGraphPoints, getEquationString } from '@/lib/graphUtils';

const FUNCTION_TYPES: FunctionType[] = ['linear', 'quadratic', 'cubic', 'exponential', 'sine'];

export default function FunctionBuilder() {
  const [score, setScore] = useState(0);
  const [level, setLevel] = useState(1);
  const [currentMission, setCurrentMission] = useState<Mission | null>(null);
  const [functionType, setFunctionType] = useState<FunctionType>('linear');
  const [params, setParams] = useState<FunctionParams>({
    type: 'linear',
    a: 1,
    b: 0,
    c: 0,
  });
  const [validationResult, setValidationResult] = useState<ValidationResult | null>(null);
  const [isValidating, setIsValidating] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showGuide, setShowGuide] = useState(false);

  // Initialize with random mission
  useEffect(() => {
    selectNewMission();
  }, []);

  const selectNewMission = () => {
    const randomMission = getRandomMission();
    setCurrentMission(randomMission);
    setValidationResult(null);
    setShowSuccess(false);
  };

  const handleFunctionTypeChange = (value: string) => {
    const newType = value as FunctionType;
    setFunctionType(newType);
    setParams({
      type: newType,
      a: 1,
      b: 0,
      c: 0,
    });
    setValidationResult(null);
  };

  const handleParameterChange = (param: 'a' | 'b' | 'c', value: number) => {
    setParams((prev) => ({
      ...prev,
      [param]: value,
    }));
    setValidationResult(null);
  };

  const handleValidate = async () => {
    setIsValidating(true);
    // Simulate async validation
    await new Promise((resolve) => setTimeout(resolve, 300));

    const result = validateMission(params, currentMission);
    setValidationResult(result);

    if (result.isValid) {
      setShowSuccess(true);
      setScore((prev) => prev + 10);
      setLevel((prev) => prev + 1);
      setTimeout(() => {
        selectNewMission();
      }, 2000);
    }

    setIsValidating(false);
  };

  const graphData = generateGraphPoints(params);
  const equation = getEquationString(params);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <header className="border-b border-white/20 bg-white/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                Function Builder Challenge
              </h1>
              <p className="text-gray-600 mt-1">Build a function that satisfies the mission</p>
            </div>
            <div className="flex gap-4 items-center">
              <Card className="bg-white/80">
                <CardContent className="py-3 px-4">
                  <div className="text-center">
                    <p className="text-sm text-gray-600">Score</p>
                    <p className="text-2xl font-bold text-blue-600">{score}</p>
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-white/80">
                <CardContent className="py-3 px-4">
                  <div className="text-center">
                    <p className="text-sm text-gray-600">Level</p>
                    <p className="text-2xl font-bold text-purple-600">{level}</p>
                  </div>
                </CardContent>
              </Card>
              <button
                onClick={() => setShowGuide(true)}
                className="p-2 rounded-full hover:bg-blue-100 transition-colors"
                title="How to play"
              >
                <HelpCircle className="w-7 h-7 text-blue-600" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* LEFT SIDE */}
          <div className="flex flex-col gap-6">
            {/* Mission Card */}
            <Card className="border-2 border-blue-200 bg-white/90 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-t-lg">
                <Trophy className="w-6 h-6 mb-2" />
                <CardTitle>Current Mission</CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                {currentMission ? (
                  <>
                    <p className="text-xl font-semibold text-gray-800">
                      {currentMission.text}
                    </p>
                    <p className="text-sm text-gray-600 mt-3 leading-relaxed">
                      {getMissionExplanation(currentMission.id)}
                    </p>
                  </>
                ) : (
                  <p className="text-gray-600">Loading mission...</p>
                )}
              </CardContent>
            </Card>

            {/* Function Template Selector */}
            <Card className="bg-white/90 shadow-lg">
              <CardHeader>
                <CardTitle className="text-lg">Function Template</CardTitle>
                <CardDescription>Choose your function type</CardDescription>
              </CardHeader>
              <CardContent>
                <Select value={functionType} onValueChange={handleFunctionTypeChange}>
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="linear">Linear: f(x) = ax + b</SelectItem>
                    <SelectItem value="quadratic">Quadratic: f(x) = ax² + bx + c</SelectItem>
                    <SelectItem value="cubic">Cubic: f(x) = ax³ + bx</SelectItem>
                    <SelectItem value="exponential">Exponential: f(x) = e^(ax)</SelectItem>
                    <SelectItem value="sine">Sine: f(x) = sin(ax)</SelectItem>
                  </SelectContent>
                </Select>
              </CardContent>
            </Card>

            {/* Parameter Sliders */}
            <Card className="bg-white/90 shadow-lg">
              <CardHeader>
                <CardTitle className="text-lg">Parameters</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Equation Preview */}
                <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <p className="text-center font-mono text-lg text-blue-900">{equation}</p>
                </div>

                {/* Parameter a */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="font-semibold text-gray-700">Parameter a</label>
                    <span className="text-lg font-bold text-blue-600">{params.a.toFixed(2)}</span>
                  </div>
                  <input
                    type="range"
                    min="-5"
                    max="5"
                    step="0.1"
                    value={params.a}
                    onChange={(e) => handleParameterChange('a', parseFloat(e.target.value))}
                    className="w-full h-2 bg-blue-200 rounded-lg appearance-none cursor-pointer"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>-5</span>
                    <span>0</span>
                    <span>5</span>
                  </div>
                </div>

                {/* Parameter b - hidden for exponential and sine */}
                {!['exponential', 'sine'].includes(functionType) && (
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <label className="font-semibold text-gray-700">Parameter b</label>
                      <span className="text-lg font-bold text-green-600">{params.b.toFixed(2)}</span>
                    </div>
                    <input
                      type="range"
                      min="-5"
                      max="5"
                      step="0.1"
                      value={params.b}
                      onChange={(e) => handleParameterChange('b', parseFloat(e.target.value))}
                      className="w-full h-2 bg-green-200 rounded-lg appearance-none cursor-pointer"
                    />
                    <div className="flex justify-between text-xs text-gray-500 mt-1">
                      <span>-5</span>
                      <span>0</span>
                      <span>5</span>
                    </div>
                  </div>
                )}

                {/* Parameter c - only for quadratic */}
                {functionType === 'quadratic' && (
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <label className="font-semibold text-gray-700">Parameter c</label>
                      <span className="text-lg font-bold text-pink-600">{params.c.toFixed(2)}</span>
                    </div>
                    <input
                      type="range"
                      min="-5"
                      max="5"
                      step="0.1"
                      value={params.c}
                      onChange={(e) => handleParameterChange('c', parseFloat(e.target.value))}
                      className="w-full h-2 bg-pink-200 rounded-lg appearance-none cursor-pointer"
                    />
                    <div className="flex justify-between text-xs text-gray-500 mt-1">
                      <span>-5</span>
                      <span>0</span>
                      <span>5</span>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* RIGHT SIDE */}
          <div className="flex flex-col gap-6">
            {/* Graph Visualization */}
            <Card className="bg-white/90 shadow-lg flex-1 flex flex-col">
              <CardHeader>
                <CardTitle className="text-lg">Graph Visualization</CardTitle>
                <CardDescription>Watch your function change in real-time</CardDescription>
              </CardHeader>
              <CardContent className="flex-1 flex items-center justify-center min-h-[300px]">
                {graphData.length > 0 ? (
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={graphData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                      <XAxis
                        dataKey="x"
                        type="number"
                        domain={[-10, 10]}
                        stroke="#666"
                        style={{ fontSize: 12 }}
                      />
                      <YAxis
                        stroke="#666"
                        style={{ fontSize: 12 }}
                        domain={['dataMin - 1', 'dataMax + 1']}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: 'rgba(255, 255, 255, 0.95)',
                          border: '2px solid #666',
                          borderRadius: '8px',
                        }}
                        formatter={(value: any) => value.toFixed(3)}
                        labelFormatter={(value: any) => `x: ${value.toFixed(3)}`}
                      />
                      <Line
                        type="monotone"
                        dataKey="y"
                        stroke="url(#colorGradient)"
                        dot={false}
                        isAnimationActive={false}
                        strokeWidth={2.5}
                      />
                      <defs>
                        <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#3b82f6" />
                          <stop offset="95%" stopColor="#ec4899" />
                        </linearGradient>
                      </defs>
                    </LineChart>
                  </ResponsiveContainer>
                ) : (
                  <p className="text-gray-500">Unable to render graph</p>
                )}
              </CardContent>
            </Card>

            {/* Validate Button */}
            <Button
              onClick={handleValidate}
              disabled={isValidating}
              className="w-full py-6 text-lg font-semibold bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white rounded-lg shadow-lg"
            >
              {isValidating ? 'Checking...' : 'Check Function'}
            </Button>

            {/* Feedback Panel */}
            {validationResult && (
              <div
                className={`transform transition-all duration-300 ${
                  showSuccess ? 'scale-100 opacity-100' : 'scale-95 opacity-90'
                }`}
              >
                <Alert
                  className={`border-2 shadow-lg ${
                    validationResult.isValid
                      ? 'border-green-400 bg-green-50'
                      : 'border-orange-400 bg-orange-50'
                  }`}
                >
                  <div className="flex gap-3">
                    {validationResult.isValid ? (
                      <>
                        <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0" />
                        <div className="flex-1">
                          <AlertTitle className="text-green-800 font-bold text-lg">
                            {validationResult.message}
                          </AlertTitle>
                          <AlertDescription className="text-green-700 mt-2">
                            <p className="font-medium mb-2">{validationResult.explanation}</p>
                            <p className="text-sm">Next mission loading...</p>
                          </AlertDescription>
                        </div>
                      </>
                    ) : (
                      <>
                        <AlertCircle className="w-6 h-6 text-orange-600 flex-shrink-0" />
                        <div className="flex-1">
                          <AlertTitle className="text-orange-800 font-bold text-lg">
                            {validationResult.message}
                          </AlertTitle>
                          <AlertDescription className="text-orange-700 mt-2">
                            <p className="font-medium mb-2">{validationResult.explanation}</p>
                            {validationResult.hint && (
                              <p className="text-sm italic text-orange-600 mt-2">
                                💡 Hint: {validationResult.hint}
                              </p>
                            )}
                          </AlertDescription>
                        </div>
                      </>
                    )}
                  </div>
                </Alert>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* How to Play Guide Modal */}
      {showGuide && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-2xl bg-white shadow-2xl max-h-[90vh] overflow-y-auto">
            <CardHeader className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white sticky top-0 z-10">
              <div className="flex justify-between items-center">
                <CardTitle className="text-2xl">How to Play</CardTitle>
                <button
                  onClick={() => setShowGuide(false)}
                  className="p-1 hover:bg-white/20 rounded-full transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
              {/* Objective */}
              <div>
                <h3 className="text-lg font-bold text-blue-600 mb-2">🎯 Objective</h3>
                <p className="text-gray-700 leading-relaxed">
                  Your goal is to build functions that satisfy specific mathematical properties. Read the mission description and adjust the function parameters to create a function that meets the requirements.
                </p>
              </div>

              {/* How It Works */}
              <div>
                <h3 className="text-lg font-bold text-indigo-600 mb-3">📋 How It Works</h3>
                <ol className="space-y-3 text-gray-700">
                  <li className="flex gap-3">
                    <span className="font-bold text-indigo-600 flex-shrink-0">1.</span>
                    <span>Read the <strong>Current Mission</strong> on the left side. It tells you what mathematical property your function must have.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-bold text-indigo-600 flex-shrink-0">2.</span>
                    <span>Choose a <strong>Function Template</strong> from the dropdown. You can pick from Linear, Quadratic, Cubic, Exponential, or Sine functions.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-bold text-indigo-600 flex-shrink-0">3.</span>
                    <span>Adjust the <strong>Parameters</strong> (a, b, c) using the sliders. Watch the graph change in real-time on the right side.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-bold text-indigo-600 flex-shrink-0">4.</span>
                    <span>Click <strong>"Check Function"</strong> to validate if your function satisfies the mission.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-bold text-indigo-600 flex-shrink-0">5.</span>
                    <span>If correct, you'll earn <strong>+10 points</strong>, advance to the next level, and get a new mission!</span>
                  </li>
                </ol>
              </div>

              {/* Parameter Guide */}
              <div>
                <h3 className="text-lg font-bold text-green-600 mb-3">⚙️ Parameters</h3>
                <div className="bg-gray-50 rounded-lg p-4 space-y-2 text-sm">
                  <p><strong className="text-blue-600">Parameter a:</strong> Controls the slope or scaling factor. Different for each function type.</p>
                  <p><strong className="text-green-600">Parameter b:</strong> Affects the linear term or intercept (not available for Exponential and Sine).</p>
                  <p><strong className="text-pink-600">Parameter c:</strong> Available only for Quadratic functions; affects the y-intercept.</p>
                </div>
              </div>

              {/* Function Templates */}
              <div>
                <h3 className="text-lg font-bold text-purple-600 mb-3">📊 Function Templates</h3>
                <div className="space-y-2 text-sm text-gray-700">
                  <p><strong className="text-purple-600">Linear:</strong> f(x) = ax + b — A straight line with slope a and y-intercept b.</p>
                  <p><strong className="text-purple-600">Quadratic:</strong> f(x) = ax² + bx + c — A parabola that opens up or down.</p>
                  <p><strong className="text-purple-600">Cubic:</strong> f(x) = ax³ + bx — A curve with one or two turning points.</p>
                  <p><strong className="text-purple-600">Exponential:</strong> f(x) = e^(ax) — Grows or decays based on the sign of a.</p>
                  <p><strong className="text-purple-600">Sine:</strong> f(x) = sin(ax) — An oscillating wave function.</p>
                </div>
              </div>

              {/* Tips */}
              <div>
                <h3 className="text-lg font-bold text-orange-600 mb-3">💡 Tips</h3>
                <ul className="space-y-2 text-gray-700 text-sm">
                  <li className="flex gap-2">
                    <span>→</span>
                    <span>Watch the <strong>Graph Visualization</strong> to see your function change in real-time.</span>
                  </li>
                  <li className="flex gap-2">
                    <span>→</span>
                    <span>Read the mission explanation to understand what you need to achieve.</span>
                  </li>
                  <li className="flex gap-2">
                    <span>→</span>
                    <span>If your function is incorrect, the app provides hints to help you adjust it.</span>
                  </li>
                  <li className="flex gap-2">
                    <span>→</span>
                    <span>Each successful mission increases your score by 10 points and your level by 1.</span>
                  </li>
                  <li className="flex gap-2">
                    <span>→</span>
                    <span>Try different function types to solve the same mission—there's often more than one correct answer!</span>
                  </li>
                </ul>
              </div>

              {/* Close Button */}
              <Button
                onClick={() => setShowGuide(false)}
                className="w-full bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white"
              >
                Got it, let's play!
              </Button>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}

function getMissionExplanation(missionId: string): string {
  const explanations: { [key: string]: string } = {
    'lin_1': 'The graph should rise from left to right with a positive slope.',
    'lin_2': 'The graph should fall from left to right with a negative slope.',
    'lin_3': 'The function must map ℝ to ℝ one-to-one with a non-zero slope.',
    'lin_4': 'The function passes through the origin: f(0) = 0.',
    'lin_5': 'The function has a negative slope and crosses the y-axis above zero.',
    
    'quad_1': 'The function is symmetric about the y-axis with no linear term.',
    'quad_2': 'The function opens upward, forming a cup shape.',
    'quad_3': 'The function opens downward, forming a cap shape.',
    'quad_4': 'The vertex is located at the origin point (0, 0).',
    'quad_5': 'The function fails the horizontal line test—it is not one-to-one.',
    
    'cub_1': 'The function has point symmetry about the origin.',
    'cub_2': 'The graph always rises from left to right without any turning points.',
    'cub_3': 'The graph always falls from left to right without any turning points.',
    'cub_4': 'The function passes through the origin: f(0) = 0.',
    'cub_5': 'The function is strictly monotonic across its entire domain.',
    
    'sin_1': 'The function has point symmetry about the origin.',
    'sin_2': 'The function repeats its pattern at regular intervals.',
    'sin_3': 'The function completes one full cycle in π units.',
    'sin_4': 'Many different x values produce the same y value.',
    'sin_5': 'The function oscillates faster than the standard pattern.',
    
    'exp_1': 'The function grows as x increases.',
    'exp_2': 'The function decays as x increases.',
    'exp_3': 'Different inputs always produce different outputs.',
    'exp_4': 'The function maps all real numbers to positive real numbers uniquely.',
    'exp_5': 'The function passes through the point (0, 1).'
  };
  return explanations[missionId] || 'Unknown mission';
}
